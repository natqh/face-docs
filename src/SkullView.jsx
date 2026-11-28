import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FACE, ORDER } from './face.js';

// Some parts are regions inside one bone (the brow ridge is the lower edge of the frontal bone; the
// mandible has four). Each region is drawn by a mask in the shader, so its edge is a smooth line
// instead of following the mesh triangles. `glsl` fills w[i] with the weight of keys[i] at point p
// (normal n); `pick` is the same rule in JS for clicks.
// Coordinates are the scan's own: metres, y up, z toward the face, x to the sides.
const REGIONS = {
  'frontal bone': {
    keys: ['browridge', 'forehead'],
    glsl: `
      float brow = (1. - smoothstep(1.629, 1.637, p.y)) * smoothstep(.027, .034, p.z) * smoothstep(.12, .32, n.z);
      w[0] = brow; w[1] = 1. - brow;`,
    pick: (p, n) => (p.y < 1.633 && p.z > .03 && n.z > .22 ? 'browridge' : 'forehead')
  },
  'mandible': {
    keys: ['angle', 'ramus', 'chin', 'jawline'],
    glsl: `
      float ang = 1. - smoothstep(.019, .023, distance(p.zy, vec2(.001, 1.525)));          // corner below the ear
      float ram = (1. - ang) * (1. - smoothstep(.038, .042, p.z)) * smoothstep(1.528, 1.533, p.y);   // upright back part
      float rest = (1. - ang) * (1. - ram);
      float chn = rest * (1. - smoothstep(.02, .025, abs(p.x))) * (1. - smoothstep(1.518, 1.523, p.y)) * smoothstep(.042, .047, p.z);
      w[0] = ang; w[1] = ram; w[2] = chn; w[3] = rest - chn;`,
    pick: p => {
      if (Math.hypot(p.z - .001, p.y - 1.525) < .021) return 'angle';
      if (p.z < .04 && p.y > 1.53) return 'ramus';
      if (Math.abs(p.x) < .0225 && p.y < 1.52 && p.z > .0445) return 'chin';
      return 'jawline';
    }
  }
};
const BONE = new THREE.Color(0x9a968c), BACK = new THREE.Color(0x5f5c56);
const HOVER = new THREE.Color(0xdcdcd8), SELECT = new THREE.Color(0xffffff);
const EASE = .16;   // seconds: time constant of the highlight fade

const surface = color => new THREE.MeshStandardMaterial({ color, roughness: .62, metalness: 0, side: THREE.DoubleSide, emissive: SELECT, emissiveIntensity: 0 });

// material for a bone that holds several regions: colour and glow are blended per pixel from the region masks
function regionMaterial(name, region, shift) {
  const uniforms = {
    uCol: { value: [0, 1, 2, 3].map(() => BONE.clone()) },
    uGlow: { value: [0, 0, 0, 0] },
    uShift: { value: shift }
  };
  const mat = surface(0xffffff);
  mat.emissiveIntensity = 1;
  mat.userData.uniforms = uniforms;
  mat.customProgramCacheKey = () => 'region-' + name;
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uShift;\nvarying vec3 vScan;\nvarying vec3 vScanN;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvScan = (modelMatrix * vec4(transformed, 1.0)).xyz - uShift;\nvScanN = mat3(modelMatrix) * objectNormal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uCol[4];\nuniform float uGlow[4];\nvarying vec3 vScan;\nvarying vec3 vScanN;\nfloat regionGlow = 0.;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          vec3 p = vScan; vec3 n = normalize(vScanN);
          float w[4]; w[0] = 0.; w[1] = 0.; w[2] = 0.; w[3] = 0.;
          ${region.glsl}
          vec3 mixed = vec3(0.);
          for (int i = 0; i < 4; i++) { mixed += w[i] * uCol[i]; regionGlow += w[i] * uGlow[i]; }
          diffuseColor.rgb = mixed;
        }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= regionGlow;');
  };
  return mat;
}

export default function SkullView({ selected, listHover, onSelect, onInteract }) {
  const hostRef = useRef(null), tipRef = useRef(null);
  const live = useRef({});
  const [status, setStatus] = useState('loading');
  const [progress, setProgress] = useState(0);
  Object.assign(live.current, { selected, listHover, onSelect, onInteract });

  useEffect(() => {
    const host = hostRef.current, tip = tipRef.current, state = live.current;
    let alive = true, frame = 0, dirty = true, pointerHover = null, lastMove = null, queued = false, down = null;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);   // transparent: the page background shows behind the skull
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);
    const cv = renderer.domElement;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
    scene.environmentIntensity = .3;

    const camera = new THREE.PerspectiveCamera(28, 1, .01, 20);
    camera.position.set(.2, .03, .72);   // slightly off-centre, so the cheekbones and jaw show depth
    scene.add(camera);
    const key = new THREE.DirectionalLight(0xffffff, 1.9); key.position.set(-1.2, 1.4, 1.2); camera.add(key);
    const fill = new THREE.DirectionalLight(0xdfe6ff, .6); fill.position.set(1.5, .2, 1); camera.add(fill);
    const rim = new THREE.DirectionalLight(0xcfd9ff, 1.4); rim.position.set(1.2, .8, -1.6); camera.add(rim);

    const controls = new OrbitControls(camera, cv);
    controls.enableDamping = true; controls.dampingFactor = .09;
    controls.minDistance = .22; controls.maxDistance = 1.8;
    controls.enablePan = false;
    controls.addEventListener('change', () => { dirty = true; });

    // ambient occlusion darkens the eye sockets, nose opening and the seams between bones
    const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
    composer.addPass(new RenderPass(scene, camera));
    const ao = new GTAOPass(scene, camera, 1, 1);
    ao.updateGtaoMaterial({ radius: .018, distanceExponent: 1.4, thickness: .6, scale: 1.15, samples: 24, screenSpaceRadius: false });
    ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 10, radiusExponent: 1, rings: 2, samples: 16 });
    composer.addPass(ao);
    composer.addPass(new OutputPass());

    const resize = new ResizeObserver(() => {
      const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); dirty = true;
    });
    resize.observe(host);

    // every clickable part has its own eased highlight levels; `apply` pushes the result to whatever draws it
    const parts = {};
    for (const k of ORDER) parts[k] = { hover: 0, sel: 0, color: BONE.clone(), glow: 0, apply: null };
    const restMat = surface(BACK.clone());
    const shift = new THREE.Vector3();   // where the skull was moved to centre it
    const pickables = [];

    let last = performance.now();
    (function loop(now) {
      frame = requestAnimationFrame(loop);
      const k = 1 - Math.exp(-Math.min(.1, (now - last) / 1000) / EASE); last = now;
      const hovered = pointerHover ?? state.listHover;
      for (const g in parts) {
        const p = parts[g], hT = g === hovered ? 1 : 0, sT = g === state.selected ? 1 : 0;
        if (Math.abs(hT - p.hover) < .002 && Math.abs(sT - p.sel) < .002) continue;
        p.hover += (hT - p.hover) * k; p.sel += (sT - p.sel) * k;
        p.color.copy(BONE).lerp(HOVER, p.hover * .55 * (1 - p.sel)).lerp(SELECT, p.sel * .7);
        p.glow = p.sel * .1 + p.hover * .02;
        p.apply?.(p);
        dirty = true;
      }
      controls.update();
      if (dirty) { dirty = false; composer.render(); }
    })(last);

    const groupOf = name => ORDER.find(key => FACE[key].match && FACE[key].match.test(name)) || null;
    const title = s => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load('models/skull.glb', gltf => {
      if (!alive) return;
      const skull = gltf.scene;
      skull.traverse(o => {
        if (!o.isMesh) return;
        const name = o.name.replace(/_/g, ' ').toLowerCase(), region = REGIONS[name], group = region ? null : groupOf(name);
        o.userData = { group, region, label: title(name) };
        if (region) {
          const mat = o.material = regionMaterial(name, region, shift), u = mat.userData.uniforms;
          region.keys.forEach((key, i) => { parts[key].apply = p => { u.uCol.value[i].copy(p.color); u.uGlow.value[i] = p.glow; }; });
        } else if (group) {
          const part = parts[group], mat = part.mat ??= surface(BONE.clone());
          part.apply = p => { mat.color.copy(p.color); mat.emissiveIntensity = p.glow; };
          o.material = mat;
        } else o.material = restMat;
        pickables.push(o);
      });
      skull.position.sub(new THREE.Box3().setFromObject(skull).getCenter(new THREE.Vector3()));
      shift.copy(skull.position);
      scene.add(skull);
      dirty = true; setStatus('ready');
    }, e => { if (alive && e.total) setProgress(e.loaded / e.total); }, err => { console.error(err); if (alive) setStatus('error'); });

    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), scan = new THREE.Vector3();
    const pick = e => {
      const r = cv.getBoundingClientRect();
      ptr.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height * 2 - 1));
      ray.setFromCamera(ptr, camera);
      const hit = ray.intersectObjects(pickables, false)[0];
      if (!hit) return null;
      const { group, region, label } = hit.object.userData;
      return { label, group: region ? region.pick(scan.copy(hit.point).sub(shift), hit.face.normal) : group };
    };
    const hover = e => {
      const o = e ? pick(e) : null, g = o ? o.group : null;
      pointerHover = g;
      host.classList.toggle('can-click', !!g);
      tip.classList.toggle('on', !!o);
      if (!o) return;
      tip.classList.toggle('plain', !g);
      tip.firstChild.textContent = g ? FACE[g].name : '';
      tip.lastChild.textContent = o.label;
      tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px';
    };
    const onMove = e => {
      if (e.buttons) { if (tip.classList.contains('on')) hover(null); return; }
      if (e.pointerType === 'touch') return;
      lastMove = e;
      if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; if (alive) hover(lastMove); }); }
    };
    const onLeave = () => hover(null);
    const onDown = e => { down = [e.clientX, e.clientY]; state.onInteract?.(); };
    const onWheel = () => state.onInteract?.();
    const onUp = e => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
      const o = pick(e);
      if (o && o.group) { tip.classList.remove('on'); state.onSelect?.(o.group); }
    };
    cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerleave', onLeave);
    cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointerup', onUp);
    cv.addEventListener('wheel', onWheel, { passive: true });

    return () => {
      alive = false; cancelAnimationFrame(frame); resize.disconnect(); controls.dispose();
      composer.dispose(); pmrem.dispose(); renderer.dispose(); cv.remove();
    };
  }, []);

  return (
    <>
      <div id="view" ref={hostRef} aria-label="3D skull. Drag to turn it, scroll to zoom, click a bone to read about it." />
      {status === 'loading' && (
        <div id="loading"><span>Loading skull</span><div className="track"><div className="fill" style={{ width: Math.round(progress * 100) + '%' }} /></div></div>
      )}
      {status === 'error' && <div id="loading" className="err">The skull could not load. Start the site with npm run dev.</div>}
      <div id="tip" ref={tipRef} role="presentation"><b /><span /></div>
    </>
  );
}
