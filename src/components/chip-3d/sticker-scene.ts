/**
 * The 3D view of the sticker preview (docs/nghiep-vu/142-xem-truoc-in-sticker.md):
 * three target objects — Laptop, Điện Thoại, hộp — drawn in plain three.js, loaded
 * only when the player opens the preview. A sticker dragged from the inventory is
 * placed on the object's surface and shown as it would print. Stores nothing: the
 * placed stickers live in React (src/components/chip-3d/sticker-stage.tsx) and this
 * scene just draws them and reports where the player drops.
 *
 * Each target object has a stickerable surface (the laptop's lid, the phone's back,
 * the box's four sides). A raycast against those surfaces turns a drop into a local
 * position and normal on the object, which the stage turns into a PlacedSticker.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { TARGET_OBJECTS, type PlacedSticker, type TargetObject } from '@/src/lib/chip/sticker-preview';

export type StickerLayout = 'sticker';

/** One stickerable face of a target object: a mesh and its outward normal. */
interface Surface {
    mesh: THREE.Mesh;
    normal: THREE.Vector3;
}

/** One target object: its group and its stickerable surfaces. */
interface TargetObject3D {
    id: TargetObject;
    group: THREE.Group;
    surfaces: Surface[];
}

const PI = Math.PI;
/** Printed size on each object, in the object's own units. */
const SIZE: Record<TargetObject, number> = { laptop: 1, phone: 0.75, box: 0.8 };
const mat = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.25, ...extra });
const glow = (color: number) => mat(color, { emissive: color, emissiveIntensity: 1.1 });
const box = (x: number, y: number, z: number) => new THREE.BoxGeometry(x, y, z);
const cyl = (a: number, b: number, h: number, open = false) => new THREE.CylinderGeometry(a, b, h, 28, 1, open);

/** A drop on a surface, in the object's own local frame. */
export interface DropHit {
    target: TargetObject;
    x: number;
    y: number;
    z: number;
    /** Outward normal, in the object's local frame. */
    nx: number;
    ny: number;
    nz: number;
}

export function createStickerScene(
    canvas: HTMLCanvasElement,
    onDrop: (hit: DropHit, size: number) => void,
    onPickSticker: (id: string | null) => void,
) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070a1f);
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 300);
    scene.add(new THREE.HemisphereLight(0x9db4ff, 0x2a1430, 2));
    const key = new THREE.DirectionalLight(0xffdcb0, 2.8);
    key.position.set(8, 14, 9);
    const rim = new THREE.DirectionalLight(0x4f7bff, 1.6);
    rim.position.set(-9, 5, -8);
    scene.add(key, rim);

    const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
        const o = new THREE.Mesh(geo, m);
        o.position.set(x, y, z);
        parent.add(o);
        return o;
    };

    // Stars, the same field as the other Chip scenes.
    const stars: number[] = [];
    for (let i = 0; i < 1800; i++) {
        const v = new THREE.Vector3().randomDirection().multiplyScalar(60 + Math.random() * 60);
        stars.push(v.x, v.y, v.z);
    }
    const starGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(stars, 3));
    const starField = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 0.3, color: 0xcfd9ff }));
    scene.add(starField);

    add(scene, cyl(7, 7.6, 0.4), mat(0x141b40, { roughness: 0.85 }), 0, -2.4, 0);
    add(scene, new THREE.TorusGeometry(6.9, 0.04, 10, 72), glow(0xf97316), 0, -2.18, 0).rotation.x = PI / 2;
    add(scene, new THREE.TorusGeometry(4.3, 0.04, 10, 72), glow(0x2563eb), 0, -2.18, 0).rotation.x = PI / 2;

    // ── The three target objects ───────────────────────────────────────────────────
    const targets: TargetObject3D[] = [];

    const register = (id: TargetObject, group: THREE.Group, surfaces: Surface[]) => {
        targets.push({ id, group, surfaces });
        scene.add(group);
    };

    /** Outward normal of a flat face, in its object's local frame (a plane faces +z). */
    const surfaceOf = (mesh: THREE.Mesh): Surface => ({ mesh, normal: new THREE.Vector3(0, 0, 1).applyQuaternion(mesh.quaternion).round() });
    const face = (parent: THREE.Object3D, w: number, h: number, color: number, x: number, y: number, z: number, turn = 0) => {
        const o = add(parent, new THREE.PlaneGeometry(w, h), mat(color, { metalness: 0.2, roughness: 0.6 }), x, y, z);
        o.rotation.y = turn;
        return o;
    };

    // Laptop: a base and a lid hinged on the back edge. Its back is turned to the camera, to be printed on.
    const laptop = new THREE.Group();
    laptop.position.set(-2.8, -2.1, 0);
    laptop.rotation.y = PI + 0.35;
    add(laptop, box(3, 0.14, 2), mat(0xb9bec9, { metalness: 0.5, roughness: 0.35 }), 0, 0, 0);
    add(laptop, box(2.6, 0.02, 1), mat(0x2a2f3d), 0, 0.08, -0.2);
    const lid = new THREE.Group();
    lid.position.set(0, 0.07, -1);
    lid.rotation.x = -0.18;
    laptop.add(lid);
    add(lid, box(3, 2, 0.08), mat(0xc9ced8, { metalness: 0.5, roughness: 0.35 }), 0, 1, 0);
    add(lid, box(2.8, 1.8, 0.02), mat(0x121a33, { roughness: 0.2 }), 0, 1, 0.045);
    const lidFace = face(lid, 3, 2, 0xe6e8ed, 0, 1, -0.045, PI);
    // The face sits inside the hinge group, so its normal carries the lid's tilt.
    register('laptop', laptop, [{ mesh: lidFace, normal: new THREE.Vector3(0, 0, -1).applyQuaternion(lid.quaternion) }]);

    // Phone: a slab standing on the floor, back to the camera.
    const phone = new THREE.Group();
    phone.position.set(0.1, -1.1, 0.6);
    phone.rotation.y = PI - 0.15;
    add(phone, box(1.1, 2.1, 0.1), mat(0x8f97a8, { metalness: 0.6, roughness: 0.3 }), 0, 0, 0);
    add(phone, box(1, 2, 0.02), mat(0x121a33, { roughness: 0.15 }), 0, 0, 0.06);
    const phoneBack = face(phone, 1.06, 2.06, 0xe6e8ed, 0, 0, -0.052, PI);
    add(phone, cyl(0.1, 0.1, 0.04), mat(0x162238, { metalness: 0.8 }), 0.3, 0.8, -0.07).rotation.x = PI / 2;
    register('phone', phone, [surfaceOf(phoneBack)]);

    // Box: a cardboard carton. All four vertical sides are stickerable.
    const boxGroup = new THREE.Group();
    boxGroup.position.set(2.8, -1.45, 0);
    boxGroup.rotation.y = -0.45;
    add(boxGroup, box(1.8, 1.5, 1.5), mat(0xb58a52, { roughness: 0.9 }), 0, 0, 0);
    add(boxGroup, box(0.3, 0.02, 1.52), mat(0xe2c892, { roughness: 0.6 }), 0, 0.76, 0);
    register('box', boxGroup, [
        surfaceOf(face(boxGroup, 1.8, 1.5, 0xd9b27a, 0, 0, 0.752)),
        surfaceOf(face(boxGroup, 1.8, 1.5, 0xd9b27a, 0, 0, -0.752, PI)),
        surfaceOf(face(boxGroup, 1.5, 1.5, 0xc79a64, 0.902, 0, 0, PI / 2)),
        surfaceOf(face(boxGroup, 1.5, 1.5, 0xc79a64, -0.902, 0, 0, -PI / 2)),
    ]);

    // ── Placed stickers ─────────────────────────────────────────────────────────────
    const textures = new Map<string, THREE.Texture>();
    const stickerMeshes = new Map<string, THREE.Mesh>();

    /**
     * SVG art is drawn to a canvas first: WebGL cannot reliably upload an SVG that has no
     * width/height. Every sticker lands centred on a square, so its shape is kept.
     */
    const loadTexture = (art: string): THREE.Texture => {
        const cached = textures.get(art);
        if (cached) return cached;
        const surface = document.createElement('canvas');
        surface.width = surface.height = 256;
        const tex = new THREE.CanvasTexture(surface);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        textures.set(art, tex);
        const img = new Image();
        img.onload = () => {
            const k = 256 / Math.max(img.width || 256, img.height || 256);
            const w = (img.width || 256) * k;
            const h = (img.height || 256) * k;
            surface.getContext('2d')?.drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
            tex.needsUpdate = true;
        };
        img.src = art;
        return tex;
    };

    const rebuildStickers = (list: PlacedSticker[]) => {
        for (const [, mesh] of stickerMeshes) {
            mesh.parent?.remove(mesh);
            mesh.geometry.dispose();
            (mesh.material as THREE.Material).dispose();
        }
        stickerMeshes.clear();
        for (const s of list) {
            const target = targets.find((t) => t.id === s.target);
            if (!target) continue;
            const tex = loadTexture(s.art);
            const mesh = new THREE.Mesh(
                new THREE.PlaneGeometry(s.size, s.size),
                new THREE.MeshBasicMaterial({ map: tex, color: 0xcccccc, transparent: true, side: THREE.DoubleSide, depthWrite: false }),
            );
            // Lie flat on the face that was hit, a hair above it so it never flickers.
            const normal = new THREE.Vector3(s.nx, s.ny, s.nz);
            const surface = target.surfaces.reduce((a, b) => (b.normal.dot(normal) > a.normal.dot(normal) ? b : a));
            mesh.position.set(s.x, s.y, s.z).addScaledVector(normal, 0.012);
            surface.mesh.getWorldQuaternion(mesh.quaternion);
            mesh.quaternion.premultiply(target.group.getWorldQuaternion(new THREE.Quaternion()).invert());
            mesh.rotateZ((s.rotation * PI) / 180);
            target.group.add(mesh);
            mesh.userData.stickerId = s.id;
            stickerMeshes.set(s.id, mesh);
        }
    };

    // The drag preview: a sticker following the cursor, billboarded to the camera.
    const dragMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false }),
    );
    dragMesh.visible = false;
    dragMesh.renderOrder = 10;
    scene.add(dragMesh);
    // 0 = no sticker in hand: a drag turns the view, a tap removes a sticker.
    let dragAspect = 0;

    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const tmpVec = new THREE.Vector3();

    /** The surface under the cursor, as a local drop hit. */
    const hitTarget = (clientX: number, clientY: number): DropHit | null => {
        const r = canvas.getBoundingClientRect();
        ndc.set(((clientX - r.left) / r.width) * 2 - 1, 1 - ((clientY - r.top) / r.height) * 2);
        ray.setFromCamera(ndc, camera);
        for (const t of targets) {
            for (const s of t.surfaces) {
                const hits = ray.intersectObject(s.mesh, false);
                if (hits.length) {
                    const world = hits[0].point.clone();
                    const local = t.group.worldToLocal(world);
                    return {
                        target: t.id,
                        x: local.x,
                        y: local.y,
                        z: local.z,
                        nx: s.normal.x,
                        ny: s.normal.y,
                        nz: s.normal.z,
                    };
                }
            }
        }
        return null;
    };

    const pointers = new Map<number, [number, number]>();
    let moved = 0;
    let pinch = 0;
    let zoom = 1;
    let theta = 0;
    let phi = 1.3;
    let touched = false;
    const view = { y: -1, r: 8.5, w: 11 };
    const look = new THREE.Vector3(0, view.y, 0);
    const goal = new THREE.Vector3();

    const down = (e: PointerEvent) => {
        if (!pointers.size) moved = 0;
        pointers.set(e.pointerId, [e.clientX, e.clientY]);
        pinch = 0;
        touched = true;
    };
    const move = (e: PointerEvent) => {
        const p = pointers.get(e.pointerId);
        if (!p) return;
        const dx = e.clientX - p[0];
        const dy = e.clientY - p[1];
        pointers.set(e.pointerId, [e.clientX, e.clientY]);
        moved += Math.abs(dx) + Math.abs(dy);
        if (pointers.size === 2) {
            const [a, b] = [...pointers.values()];
            const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
            if (pinch) zoom = THREE.MathUtils.clamp((zoom * pinch) / d, 0.5, 1.5);
            pinch = d;
            moved = 99;
        } else {
            // A sticker in hand follows the pointer over an object; dragging anywhere else turns the view.
            const hit = dragAspect ? hitTarget(e.clientX, e.clientY) : null;
            dragMesh.visible = !!hit;
            if (hit) {
                const target = targets.find((t) => t.id === hit.target)!;
                tmpVec.set(hit.x, hit.y, hit.z);
                target.group.localToWorld(tmpVec);
                dragMesh.position.copy(tmpVec).addScaledVector(
                    new THREE.Vector3(hit.nx, hit.ny, hit.nz).applyQuaternion(target.group.quaternion),
                    0.02,
                );
            } else {
                theta -= dx * 0.006;
                phi = THREE.MathUtils.clamp(phi - dy * 0.004, 0.6, 1.65);
            }
        }
    };
    const up = (e: PointerEvent) => {
        if (!pointers.delete(e.pointerId) || e.type !== 'pointerup' || moved > 8) return;
        const r = canvas.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
        ray.setFromCamera(ndc, camera);
        const printed = ray.intersectObjects([...stickerMeshes.values()], false)[0];
        dragMesh.visible = false;
        if (printed) {
            onPickSticker(printed.object.userData.stickerId as string);
            return;
        }
        const hit = dragAspect ? hitTarget(e.clientX, e.clientY) : null;
        if (hit) onDrop(hit, SIZE[hit.target]);
    };
    const wheel = (e: WheelEvent) => {
        if (!e.ctrlKey) return;
        e.preventDefault();
        zoom = THREE.MathUtils.clamp(zoom * (1 + e.deltaY * 0.01), 0.5, 1.5);
    };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('pointerleave', up);
    canvas.addEventListener('wheel', wheel, { passive: false });

    // Build the composer BEFORE the resize handler so the handler can safely
    // reference `composer` without hitting a temporal-dead-zone error (the
    // ResizeObserver fires on the next microtask, but the direct `resize()`
    // call below runs synchronously and would touch an uninitialized binding).
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.45, 0.88));
    composer.addPass(new OutputPass());

    const resize = () => {
        const { clientWidth: w, clientHeight: h } = canvas;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        composer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    resize();

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let first = true;
    let visible = true;
    const seen = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    seen.observe(canvas);
    const timer = new THREE.Timer();
    renderer.setAnimationLoop(() => {
        timer.update();
        const dt = Math.min(timer.getDelta(), 0.05);
        if (!visible) return;
        const t = still ? 0 : timer.getElapsed();
        const k = still || first ? 1 : 1 - Math.exp(-dt * 4);
        first = false;
        if (!still && !touched) theta = Math.sin(t * 0.4) * 0.2;
        starField.rotation.y = t * 0.006;
        goal.set(0, view.y, 0);
        let radius = Math.max(view.r, view.w / camera.aspect);
        look.lerp(goal, k);
        goal.setFromSphericalCoords(radius * zoom, phi, theta).add(look);
        camera.position.lerp(goal, k);
        camera.lookAt(look);
        // Billboard the drag preview to the camera.
        if (dragMesh.visible) dragMesh.quaternion.copy(camera.quaternion);
        composer.render();
    });

    return {
        /** Begin showing a sticker being dragged over the scene. */
        showDrag(art: string, aspect: number) {
            dragAspect = aspect;
            const tex = loadTexture(art);
            dragMesh.geometry.dispose();
            dragMesh.geometry = new THREE.PlaneGeometry(1, 1);
            (dragMesh.material as THREE.MeshBasicMaterial).map = tex;
            (dragMesh.material as THREE.MeshBasicMaterial).needsUpdate = true;
            // Shown once the pointer is over an object.
            dragMesh.visible = false;
        },
        /** Stop showing the drag preview. */
        hideDrag() {
            dragAspect = 0;
            dragMesh.visible = false;
        },
        /** Redraw the placed stickers from the current list. */
        setPlaced(list: PlacedSticker[]) {
            rebuildStickers(list);
        },
        dispose() {
            renderer.setAnimationLoop(null);
            sizes.disconnect();
            seen.disconnect();
            canvas.removeEventListener('pointerdown', down);
            canvas.removeEventListener('pointermove', move);
            canvas.removeEventListener('pointerup', up);
            canvas.removeEventListener('pointercancel', up);
            canvas.removeEventListener('pointerleave', up);
            canvas.removeEventListener('wheel', wheel);
            for (const [, mesh] of stickerMeshes) {
                mesh.geometry.dispose();
                (mesh.material as THREE.Material).dispose();
            }
            stickerMeshes.clear();
            dragMesh.geometry.dispose();
            (dragMesh.material as THREE.Material).dispose();
            for (const tex of textures.values()) tex.dispose();
            scene.traverse((o) => {
                if (!(o instanceof THREE.Mesh) && !(o instanceof THREE.Points)) return;
                o.geometry.dispose();
                for (const m of [o.material].flat()) m.dispose();
            });
            composer.passes.forEach((p) => p.dispose());
            composer.dispose();
            renderer.dispose();
        },
    };
}

/** The target object ids, for the selector. */
export const STICKER_TARGETS = TARGET_OBJECTS;
