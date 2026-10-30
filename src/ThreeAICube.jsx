import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * ThreeAICube
 * Enterprise Awwwards-Quality Holographic AI Cube
 * Four floating labels: Think, Build, Learn, Deploy
 */
export default function ThreeAICube() {
  const mountRef = useRef(null);
  const labels = ["Think", "Build", "Learn", "Deploy"];
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % labels.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [labels.length]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(3.2, 2.6, 4.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Outer Glass Cube with transmission
    const boxGeo = new THREE.BoxGeometry(1.7, 1.7, 1.7);
    const boxMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      metalness: 0.15,
      roughness: 0.1,
      transparent: true,
      opacity: 0.22,
      transmission: 0.7,
      thickness: 1.2,
    });
    const boxMesh = new THREE.Mesh(boxGeo, boxMat);
    group.add(boxMesh);

    // Neon Edges
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.85,
    });
    const edges = new THREE.LineSegments(edgesGeo, edgesMat);
    group.add(edges);

    // 2. Inner Glowing Core
    const innerGeo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.6,
      wireframe: true,
    });
    const innerCube = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerCube);

    // 3. Floating Light Pulses / Nodes
    const pulseCount = 32;
    const pulseGeo = new THREE.BufferGeometry();
    const pulsePos = new Float32Array(pulseCount * 3);
    for (let i = 0; i < pulseCount; i++) {
      pulsePos[i * 3] = (Math.random() - 0.5) * 1.6;
      pulsePos[i * 3 + 1] = (Math.random() - 0.5) * 1.6;
      pulsePos[i * 3 + 2] = (Math.random() - 0.5) * 1.6;
    }
    pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePos, 3));
    const pulseMat = new THREE.PointsMaterial({
      size: 0.045,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    const pulses = new THREE.Points(pulseGeo, pulseMat);
    group.add(pulses);

    // 4. Subtle Base Pedestal Platform
    const platformGeo = new THREE.RingGeometry(1.2, 1.7, 48);
    const platformMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.15,
    });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.rotation.x = Math.PI / 2;
    platform.position.y = -1.25;
    group.add(platform);

    // Lighting
    const pointLight = new THREE.PointLight(0x3b82f6, 2.5, 10);
    pointLight.position.set(2, 2.5, 3);
    scene.add(pointLight);

    const ambLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambLight);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      group.rotation.y = elapsed * 0.22;
      innerCube.rotation.x = elapsed * 0.35;
      innerCube.rotation.z = -elapsed * 0.28;

      const scalePulse = 1 + Math.sin(elapsed * 2.2) * 0.05;
      innerCube.scale.set(scalePulse, scalePulse, scalePulse);

      group.position.y = Math.sin(elapsed * 1.3) * 0.07;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      boxGeo.dispose();
      boxMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      platformGeo.dispose();
      platformMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[360px] sm:h-[400px] flex items-center justify-center">
      {/* 3D Canvas */}
      <div ref={mountRef} className="w-full h-full relative z-0" />

      {/* Floating 4 Pills: Think, Build, Learn, Deploy */}
      <div className="absolute top-4 inset-x-0 flex justify-center gap-2 pointer-events-none z-10 px-4">
        {labels.map((l, i) => {
          const isActive = i === activeIdx;
          return (
            <div
              key={l}
              className={`px-3 py-1 rounded-full text-[11px] font-mono tracking-widest uppercase transition-all duration-500 backdrop-blur-md border ${
                isActive
                  ? "bg-blue-500/20 border-blue-400 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.35)] scale-105"
                  : "bg-white/[0.03] border-white/[0.06] text-slate-500 opacity-60"
              }`}
            >
              {l}
            </div>
          );
        })}
      </div>

      {/* Active Hologram Pill at bottom */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full backdrop-blur-md bg-[#050816]/90 border border-blue-500/30 text-blue-300 text-xs font-mono font-semibold tracking-widest uppercase shadow-[0_0_20px_rgba(59,130,246,0.25)] flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
        <span>Holographic AI Core · {labels[activeIdx]}</span>
      </div>
    </div>
  );
}
