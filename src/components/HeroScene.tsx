"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Mesh, Object3D } from "three";

export type SceneLink = { objectName: string; url: string; label: string };

type HeroSceneProps = {
  links: SceneLink[];
  alt: string;
  hint: string;
  credit: string;
};

const MODEL_URL = "/3d/hero-scene.glb";
const STILL_URL = "/3d/hero-scene.webp";
const DRACO_PATH = "/draco/";

/**
 * Interactive 3D hero (model built in Blender, see hero-3d/build_scene.py).
 * Not shown on phones (below the md breakpoint) at all.
 * Shows a still render first; on larger screens with WebGL and no
 * reduced-motion preference, loads three.js after the page is idle and fades
 * the live scene in. The floating app tiles open their app pages on click.
 */
export function HeroScene({ links, alt, hint, credit }: HeroSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const linksRef = useRef(links);
  linksRef.current = links;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const smallScreen = window.matchMedia("(max-width: 767px)").matches;
    const canvasTest = document.createElement("canvas");
    const hasWebGL = !!(
      canvasTest.getContext("webgl2") || canvasTest.getContext("webgl")
    );
    if (reduceMotion || smallScreen || !hasWebGL) return;

    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      const [{ GLTFLoader }, { DRACOLoader }, { RoomEnvironment }] =
        await Promise.all([
          import("three/examples/jsm/loaders/GLTFLoader.js"),
          import("three/examples/jsm/loaders/DRACOLoader.js"),
          import("three/examples/jsm/environments/RoomEnvironment.js"),
        ]);
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.95;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";

      const scene = new THREE.Scene();
      // soft image-based light so the textures and bronze read naturally
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      pmrem.dispose();
      scene.environment = envTexture;
      scene.environmentIntensity = 0.2;
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
      const target = new THREE.Vector3(0, 1.4, 0);
      const baseCam = new THREE.Vector3(0, 7.4, 11.6);
      camera.position.copy(baseCam);
      camera.lookAt(target);

      scene.add(new THREE.HemisphereLight(0xbfdcff, 0x1e293b, 0.55));
      const sun = new THREE.DirectionalLight(0xfff1dc, 2.6);
      sun.position.set(-6, 10, 8);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.camera.left = -6;
      sun.shadow.camera.right = 6;
      sun.shadow.camera.top = 6;
      sun.shadow.camera.bottom = -6;
      sun.shadow.camera.near = 1;
      sun.shadow.camera.far = 30;
      sun.shadow.bias = -0.0005;
      sun.shadow.normalBias = 0.02;
      scene.add(sun);
      const rim = new THREE.DirectionalLight(0x7dd3fc, 1.1);
      rim.position.set(6, 4, -8);
      scene.add(rim);

      const draco = new DRACOLoader().setDecoderPath(DRACO_PATH);
      const gltf = await new GLTFLoader()
        .setDRACOLoader(draco)
        .loadAsync(MODEL_URL);
      draco.dispose();
      if (disposed) {
        renderer.dispose();
        return;
      }
      const root = gltf.scene;
      root.traverse((obj) => {
        const mesh = obj as Mesh;
        if (!mesh.isMesh) return;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      });
      scene.add(root);

      const island = root.getObjectByName("Island");
      const links = linksRef.current;
      const linkByName = new Map(links.map((l) => [l.objectName, l]));
      const tiles = links
        .map((l) => root.getObjectByName(l.objectName))
        .filter((o): o is NonNullable<typeof o> => !!o)
        .map((obj, i) => ({
          obj,
          baseY: obj.position.y,
          baseRotY: obj.rotation.y,
          phase: i * 1.7,
          hover: 0,
        }));

      mount.appendChild(renderer.domElement);

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = mount;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(mount);

      // pointer: parallax + hover/click on app tiles
      const pointer = new THREE.Vector2(0, 0);
      const parallax = new THREE.Vector2(0, 0);
      const raycaster = new THREE.Raycaster();
      let hovered: (typeof tiles)[number] | null = null;

      const tileFor = (object: Object3D | null) => {
        while (object) {
          const tile = tiles.find((t) => t.obj === object);
          if (tile) return tile;
          object = object.parent;
        }
        return null;
      };

      const onMove = (event: PointerEvent) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.set(
          ((event.clientX - rect.left) / rect.width) * 2 - 1,
          -((event.clientY - rect.top) / rect.height) * 2 + 1,
        );
        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObjects(
          tiles.map((t) => t.obj),
          true,
        )[0];
        hovered = hit ? tileFor(hit.object) : null;
        renderer.domElement.style.cursor = hovered ? "pointer" : "default";
        renderer.domElement.title = hovered
          ? (linkByName.get(hovered.obj.name)?.label ?? "")
          : "";
      };
      const onLeave = () => {
        pointer.set(0, 0);
        hovered = null;
        renderer.domElement.style.cursor = "default";
      };
      const onClick = () => {
        if (!hovered) return;
        const link = linkByName.get(hovered.obj.name);
        if (link) window.open(link.url, "_blank", "noopener,noreferrer");
      };
      renderer.domElement.addEventListener("pointermove", onMove);
      renderer.domElement.addEventListener("pointerleave", onLeave);
      renderer.domElement.addEventListener("click", onClick);

      // only animate while visible
      let visible = true;
      const visibilityObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      visibilityObserver.observe(mount);

      const clock = new THREE.Clock();
      let frame = 0;
      const tick = () => {
        frame = requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        const t = clock.getElapsedTime();

        if (island) island.rotation.y = Math.sin(t * 0.18) * 0.35;
        for (const tile of tiles) {
          tile.hover += ((hovered === tile ? 1 : 0) - tile.hover) * 0.12;
          tile.obj.position.y =
            tile.baseY +
            Math.sin(t * 1.1 + tile.phase) * 0.18 +
            tile.hover * 0.25;
          tile.obj.rotation.y =
            tile.baseRotY + Math.sin(t * 0.7 + tile.phase) * 0.18;
          tile.obj.scale.setScalar(1 + tile.hover * 0.15);
        }

        parallax.lerp(pointer, 0.05);
        camera.position.set(
          baseCam.x + parallax.x * 1.6,
          baseCam.y + parallax.y * 0.9,
          baseCam.z,
        );
        camera.lookAt(target);
        renderer.render(scene, camera);
      };
      tick();
      setLive(true);

      cleanup = () => {
        cancelAnimationFrame(frame);
        resizeObserver.disconnect();
        visibilityObserver.disconnect();
        renderer.domElement.removeEventListener("pointermove", onMove);
        renderer.domElement.removeEventListener("pointerleave", onLeave);
        renderer.domElement.removeEventListener("click", onClick);
        root.traverse((obj) => {
          const mesh = obj as Mesh;
          if (!mesh.isMesh) return;
          mesh.geometry.dispose();
          const materials = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          materials.forEach((m) => m.dispose());
        });
        envTexture.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // load after the rest of the page is idle
    const idle =
      window.requestIdleCallback ??
      ((cb: () => void) => window.setTimeout(cb, 300));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(() => {
      start().catch(() => setLive(false)); // keep the still image if anything fails
    });

    return () => {
      disposed = true;
      cancelIdle(handle);
      cleanup();
    };
  }, []);

  return (
    // Phones get nothing: display:none plus a lazy (non-preloaded) still
    // means neither the image nor three.js / the model is ever fetched there.
    <figure className="relative mx-auto hidden aspect-[4/5] w-full max-w-[420px] md:block lg:max-w-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 bottom-6 top-1/3 -z-10 rounded-full bg-sky-500/20 blur-3xl"
      />
      <Image
        src={STILL_URL}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 420px, 80vw"
        className={`object-contain transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`}
      />
      <div
        ref={mountRef}
        className={`absolute inset-0 transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`}
      />
      <figcaption className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-1 text-center text-[0.65rem] uppercase tracking-[0.22em] text-slate-500">
        {live ? <span className="pointer-events-none">{hint}</span> : null}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="normal-case tracking-normal text-slate-600 transition hover:text-slate-400"
        >
          {credit}
        </a>
      </figcaption>
    </figure>
  );
}
