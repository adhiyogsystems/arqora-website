"use client";

import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/Logo";

/**
 * The Arqora mark as a real 3D object: a metallic arch with a glowing saffron
 * keystone, floating in a ring of particles. It follows the pointer, can be
 * dragged to spin, and pauses when off screen. If WebGL is unavailable the flat
 * logo is shown instead.
 */
export function Logo3D({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      try {
        // Let the page paint first: load the 3D code when the browser is idle.
        await new Promise<void>((resolve) => {
          const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
          if (w.requestIdleCallback) w.requestIdleCallback(() => resolve(), { timeout: 1500 });
          else setTimeout(resolve, 300);
        });
        if (disposed) return;
        const THREE = await import("three");
        const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
        if (disposed) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        el.appendChild(renderer.domElement);
        renderer.domElement.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y";

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
        camera.position.set(0, 0, 15.5);

        const group = new THREE.Group();
        scene.add(group);

        // Arch: up the left side, over a half circle, down the right side.
        const R = 2.2;
        const H = 1.6;

        const metal = new THREE.MeshPhysicalMaterial({ color: 0xdfe4ff, metalness: 1, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.4 });
        const tube = (r: number, radius: number, h: number, mat: import("three").Material, z = 0) => {
          const p = new THREE.CurvePath<import("three").Vector3>();
          p.add(new THREE.LineCurve3(new THREE.Vector3(-r, -h, z), new THREE.Vector3(-r, 0, z)));
          p.add(new THREE.CatmullRomCurve3(new THREE.EllipseCurve(0, 0, r, r, Math.PI, 0, true).getPoints(48).map((q) => new THREE.Vector3(q.x, q.y, z))));
          p.add(new THREE.LineCurve3(new THREE.Vector3(r, 0, z), new THREE.Vector3(r, -h, z)));
          const g = new THREE.Group();
          g.add(new THREE.Mesh(new THREE.TubeGeometry(p, 160, radius, 32, false), mat));
          const capGeo = new THREE.SphereGeometry(radius, 32, 24);
          for (const x of [-r, r]) {
            const cap = new THREE.Mesh(capGeo, mat);
            cap.position.set(x, -h, z);
            g.add(cap);
          }
          return g;
        };

        group.add(tube(R, 0.42, H, metal));

        // The aura: a glowing core inside the arch, with a thin ring and a soft halo.
        const keyMat = new THREE.MeshStandardMaterial({ color: 0xffb870, emissive: 0xf0a04b, emissiveIntensity: 1.1, metalness: 0.1, roughness: 0.3 });
        const key = new THREE.Mesh(new THREE.SphereGeometry(0.62, 48, 32), keyMat);
        key.position.set(0, 0.1, 0);
        group.add(key);
        const auraRing = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.018, 12, 120), new THREE.MeshBasicMaterial({ color: 0xffd9a8, transparent: true, opacity: 0.5 }));
        auraRing.position.copy(key.position);
        group.add(auraRing);
        // A soft radial glow behind the core, drawn once on a small canvas.
        const glow = document.createElement("canvas");
        glow.width = glow.height = 256;
        const gx = glow.getContext("2d")!;
        const grad = gx.createRadialGradient(128, 128, 0, 128, 128, 128);
        grad.addColorStop(0, "rgba(255,196,120,0.95)");
        grad.addColorStop(0.3, "rgba(240,160,75,0.42)");
        grad.addColorStop(0.65, "rgba(140,155,255,0.12)");
        grad.addColorStop(1, "rgba(140,155,255,0)");
        gx.fillStyle = grad;
        gx.fillRect(0, 0, 256, 256);
        const glowTex = new THREE.CanvasTexture(glow);
        glowTex.colorSpace = THREE.SRGBColorSpace;
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false }));
        halo.scale.set(5.2, 5.2, 1);
        halo.position.copy(key.position);
        group.add(halo);
        let baseY = -0.9;

        // Rings and particles
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x8c9bff, transparent: true, opacity: 0.35 });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.012, 8, 200), ringMat);
        ring.rotation.x = 1.15;
        scene.add(ring);
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.7, 0.01, 8, 200), new THREE.MeshBasicMaterial({ color: 0xf0a04b, transparent: true, opacity: 0.28 }));
        ring2.rotation.set(1.2, 0.6, 0);
        scene.add(ring2);

        const N = 520;
        const pos = new Float32Array(N * 3);
        for (let i = 0; i < N; i++) {
          const a = Math.random() * Math.PI * 2;
          const r = 3.4 + Math.random() * 3.6;
          pos[i * 3] = Math.cos(a) * r;
          pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
          pos[i * 3 + 2] = Math.sin(a) * r - 1;
        }
        const pg = new THREE.BufferGeometry();
        pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        const points = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xc9d0ff, size: 0.035, transparent: true, opacity: 0.8, depthWrite: false }));
        scene.add(points);

        const key1 = new THREE.PointLight(0xf0a04b, 40, 20);
        key1.position.set(3, 3, 5);
        const key2 = new THREE.PointLight(0x7d8cff, 55, 22);
        key2.position.set(-5, -1, 4);
        scene.add(key1, key2);

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let tx = 0, ty = 0, rx = 0, ry = 0, spin = 0, dragging = false, lastX = 0, visible = true, raf = 0;

        const resize = () => {
          const w = el.clientWidth || 1;
          const h = el.clientHeight || 1;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          const mobile = w / h < 0.9;
          camera.position.z = mobile ? 19 : 15.5;
          baseY = mobile ? 0.02 : -0.9;
          group.scale.setScalar(mobile ? 0.3 : 0.44);
          camera.updateProjectionMatrix();
        };
        const ro = new ResizeObserver(resize);
        ro.observe(el);
        resize();

        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
          if (dragging) {
            spin += (e.clientX - lastX) * 0.012;
            lastX = e.clientX;
          }
        };
        const onDown = (e: PointerEvent) => {
          dragging = true;
          lastX = e.clientX;
        };
        const onUp = () => (dragging = false);
        window.addEventListener("pointermove", onMove);
        el.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);

        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
        io.observe(el);

        const clock = new THREE.Clock();
        const render = () => {
          raf = requestAnimationFrame(render);
          if (!visible) return;
          const t = clock.getElapsedTime();
          if (!reduce) {
            if (!dragging) spin += (0 - spin) * 0.02; // drift back after a drag
            rx += (ty * 0.35 - rx) * 0.06;
            ry += (tx * 0.6 + spin - ry) * 0.06;
            group.rotation.set(rx, ry + Math.sin(t * 0.6) * 0.18, 0);
            group.position.y = baseY + Math.sin(t * 0.9) * 0.1;
            ring.rotation.z = t * 0.12;
            ring2.rotation.z = -t * 0.18;
            points.rotation.y = t * 0.04;
            const s = 1 + Math.sin(t * 2.2) * 0.06;
            halo.scale.set(5.2 * s, 5.2 * s, 1);
            keyMat.emissiveIntensity = 1 + Math.sin(t * 2.2) * 0.35;
          }
          renderer.render(scene, camera);
        };
        render();

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          io.disconnect();
          window.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointerup", onUp);
          scene.traverse((o) => {
            const m = o as import("three").Mesh;
            m.geometry?.dispose?.();
            const mat = m.material as import("three").Material | import("three").Material[] | undefined;
            if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
            else mat?.dispose?.();
          });
          pmrem.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        if (!disposed) setFailed(true);
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={host} className={`relative cursor-grab active:cursor-grabbing ${className}`} role="img" aria-label="Arqora 3D logo">
      {failed && (
        <div className="flex h-full items-center justify-center">
          <Logo size={180} />
        </div>
      )}
    </div>
  );
}
