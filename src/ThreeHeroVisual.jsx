import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { Terminal, Cpu, Sparkles, Brain, Code2, ArrowUpRight } from "lucide-react";

/**
 * ThreeHeroVisual
 * High-Density Interactive AI Workstation Visual:
 * - 3D Quantum AI Sphere with multi-layered neon orbital rings
 * - Glassmorphic Live Architecture & Telemetry HUD card (occupies space meaningfully)
 * - Interactive metrics, live active neural status, tech tags
 * - Completely responsive on both mobile and laptop
 */
export default function ThreeHeroVisual() {
  const containerRef = useRef(null);
  const canvasHolderRef = useRef(null);

  useEffect(() => {
    const container = canvasHolderRef.current;
    if (!container) return;

    // 1. Three.js Scene Setup
    const scene = new THREE.Scene();
    const width = container.clientWidth;
    const height = container.clientHeight;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const visualGroup = new THREE.Group();
    scene.add(visualGroup);

    // 2. Multi-tier Orbital Gyroscope Rings
    const ring1Geo = new THREE.TorusGeometry(2.2, 0.02, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.75,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.3;
    ring1.rotation.y = -Math.PI / 6;
    visualGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.55, 0.014, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.5,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI / 1.9;
    ring2.rotation.y = Math.PI / 5;
    visualGroup.add(ring2);

    // 3. Central Holographic Core
    const coreGroup = new THREE.Group();
    visualGroup.add(coreGroup);

    // Crystalline multi-face geometry
    const coreGeo = new THREE.IcosahedronGeometry(1.25, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
      roughness: 0.15,
      metalness: 0.8,
      transparent: true,
      opacity: 0.65,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // Neon Wireframe Shell
    const wireGeo = new THREE.IcosahedronGeometry(1.27, 1);
    const wireEdges = new THREE.EdgesGeometry(wireGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.9,
    });
    const wireMesh = new THREE.LineSegments(wireEdges, wireMat);
    coreGroup.add(wireMesh);

    // Outer Geodesic Cage
    const cageGeo = new THREE.DodecahedronGeometry(1.7, 0);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.35,
    });
    const cageMesh = new THREE.LineSegments(cageEdges, cageMat);
    coreGroup.add(cageMesh);

    // Orbiting particle swarm
    const pCount = 90;
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const radius = 1.8 + Math.random() * 1.3;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pPositions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      pPositions[i * 3 + 1] = radius * Math.sin(phi);
      pPositions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.07,
      transparent: true,
      opacity: 0.8,
    });
    const pMesh = new THREE.Points(pGeo, pMat);
    visualGroup.add(pMesh);

    // Ambient & Point Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const pLight = new THREE.PointLight(0x38bdf8, 2.5, 12);
    pLight.position.set(3, 3, 3);
    scene.add(pLight);

    // Mouse & Touch Tracking (Seamless Mobile + Desktop)
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.35;
      targetY = y * 0.25;
    };

    const handleTouchMove = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      const touch = e.touches[0];
      const rect = container.getBoundingClientRect();
      const x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((touch.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.45;
      targetY = y * 0.35;
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    container.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: true });
    container.addEventListener("touchend", handleMouseLeave, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      ring1.rotation.z = elapsed * 0.35;
      ring2.rotation.z = -elapsed * 0.22;

      coreGroup.rotation.x = elapsed * 0.25;
      coreGroup.rotation.y = elapsed * 0.35;
      coreGroup.position.y = Math.sin(elapsed * 1.5) * 0.1;

      cageMesh.rotation.y = -elapsed * 0.18;
      pMesh.rotation.y = elapsed * 0.08;

      visualGroup.rotation.y += (targetX - visualGroup.rotation.y) * 0.05;
      visualGroup.rotation.x += (-targetY - visualGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireEdges.dispose();
      wireMat.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-lg lg:max-w-none flex flex-col items-center"
    >
      {/* 1. Main Interactive 3D Canvas Box (occupies upper/central hero space) */}
      <div className="relative w-full h-[320px] sm:h-[360px] lg:h-[380px] flex items-center justify-center">
        {/* Soft Ambient Radial Backlight */}
        <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-blue-600/25 via-indigo-500/20 to-cyan-400/25 blur-3xl pointer-events-none -z-10" />

        <div
          ref={canvasHolderRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
        />

        {/* Floating Core Badges */}
        <div className="absolute top-2 left-2 sm:left-4 px-3.5 py-1.5 rounded-full bg-[#090d21]/80 backdrop-blur-md border border-cyan-500/30 shadow-xl flex items-center gap-2 pointer-events-none">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-[11px] font-mono text-cyan-200 font-semibold tracking-wide">
            Quantum Neural Core
          </span>
        </div>

        <div className="absolute bottom-2 right-2 sm:right-4 px-3.5 py-1.5 rounded-full bg-[#090d21]/80 backdrop-blur-md border border-indigo-500/30 shadow-xl flex items-center gap-2 pointer-events-none">
          <span className="text-[11px] font-mono text-slate-300 font-semibold">
            ⚡ 60 FPS WebGL
          </span>
        </div>
      </div>

      {/* 2. Sleek Glassmorphic Developer Architecture Terminal Card (fills the lower hero space elegantly) */}
      <div className="w-full mt-2 bg-[#090d21]/75 backdrop-blur-xl border border-white/[0.08] hover:border-blue-500/30 rounded-2xl p-4 sm:p-5 shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
            <span className="ml-2 text-[11px] font-mono text-slate-400">vinod-sutar.ai // architecture</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            SYSTEM ONLINE
          </span>
        </div>

        {/* Active Tech Capabilities Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <Brain size={16} />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">AI & ML Models</p>
              <p className="text-[10px] text-slate-400 font-mono">LLMs · RAG · Vision</p>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
              <Code2 size={16} />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">Full-Stack Dev</p>
              <p className="text-[10px] text-slate-400 font-mono">React · Spring Boot</p>
            </div>
          </div>
        </div>

        {/* Quick Tech Chips Row */}
        <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="text-blue-400">#BIDAR_KARNATAKA</span>
          <span className="text-slate-300">Open to Opportunities</span>
          <a
            href="#portfolio"
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
          >
            Explore <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
