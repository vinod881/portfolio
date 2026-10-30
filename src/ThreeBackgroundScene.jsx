import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * ThreeBackgroundScene
 * Atmospheric Deep Tech Cosmos Background:
 * - Glowing radial soft-glow particle orbs (just like the reference image: soft luminous purple/violet and cyan glowing bokeh dots)
 * - Constellation network and subtle starry field
 * - Ambient floating wireframe polyhedra (Torus Knot, Icosahedron, Octahedron)
 * - Fluid scroll zoom and mouse parallax with instant responsive stopping
 */
export default function ThreeBackgroundScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.015);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 22);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // 2. HELPER: Generate Soft Glowing Radial Dot Texture
    const createGlowDotTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext("2d");

      const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(0.2, "rgba(255, 255, 255, 0.85)");
      gradient.addColorStop(0.45, "rgba(255, 255, 255, 0.35)");
      gradient.addColorStop(0.8, "rgba(255, 255, 255, 0.08)");
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 128, 128);

      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    const glowTexture = createGlowDotTexture();

    // 3. BOLDER, DEEPER GLOWING COLORED ORBS & DOTS
    const orbsGroup = new THREE.Group();
    scene.add(orbsGroup);

    const orbData = [
      // Deep saturated purple/violet glowing orbs (rich & vivid)
      { x: -5, y: -2, z: -8, size: 4.2, color: 0x9333ea, pulseSpeed: 1.2 },
      { x: -11, y: 7, z: -12, size: 4.8, color: 0x8b5cf6, pulseSpeed: 1.5 },
      { x: 12, y: -5, z: -10, size: 4.0, color: 0xa855f7, pulseSpeed: 1.1 },
      { x: 3, y: 7, z: -14, size: 3.6, color: 0x7c3aed, pulseSpeed: 1.3 },
      { x: -8, y: -12, z: -15, size: 5.2, color: 0x6d28d9, pulseSpeed: 0.9 },

      // Vivid electric cyan / neon teal glowing orbs
      { x: -6, y: 5, z: -7, size: 2.2, color: 0x06b6d4, pulseSpeed: 1.8 },
      { x: -2, y: 8, z: -10, size: 2.5, color: 0x00f0ff, pulseSpeed: 1.4 },
      { x: 7, y: 4, z: -8, size: 2.4, color: 0x38bdf8, pulseSpeed: 1.6 },
      { x: 9, y: -10, z: -12, size: 2.6, color: 0x0284c7, pulseSpeed: 1.2 },
      { x: -12, y: -4, z: -14, size: 2.8, color: 0x06b6d4, pulseSpeed: 1.5 },
      { x: 1, y: -7, z: -9, size: 2.2, color: 0x22d3ee, pulseSpeed: 1.7 },
    ];

    const orbSprites = orbData.map((d) => {
      const mat = new THREE.SpriteMaterial({
        map: glowTexture,
        color: d.color,
        transparent: true,
        opacity: 0.95, // Noticeably deeper and more vivid
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(d.x, d.y, d.z);
      sprite.scale.set(d.size, d.size, 1);
      orbsGroup.add(sprite);
      return { sprite, baseSize: d.size, pulseSpeed: d.pulseSpeed, baseOpacity: mat.opacity };
    });

    // 4. Stellar Background Particles
    const starCount = 450;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const colCyan = new THREE.Color(0x00f0ff);
    const colIndigo = new THREE.Color(0x818cf8);
    const colPurple = new THREE.Color(0xa855f7);
    const colWhite = new THREE.Color(0xffffff);

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 80;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 80;
      starPositions[i * 3 + 2] = -5 - Math.random() * 65;

      const r = Math.random();
      const col = r < 0.35 ? colCyan : r < 0.65 ? colIndigo : r < 0.85 ? colPurple : colWhite;
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.16,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // 5. Constellation Lines
    const lineCount = 40;
    const linePositions = new Float32Array(lineCount * 6);
    for (let i = 0; i < lineCount; i++) {
      const idx1 = Math.floor(Math.random() * (starCount / 2));
      const idx2 = Math.floor(Math.random() * (starCount / 2));
      linePositions[i * 6] = starPositions[idx1 * 3];
      linePositions[i * 6 + 1] = starPositions[idx1 * 3 + 1];
      linePositions[i * 6 + 2] = starPositions[idx1 * 3 + 2];
      linePositions[i * 6 + 3] = starPositions[idx2 * 3];
      linePositions[i * 6 + 4] = starPositions[idx2 * 3 + 1];
      linePositions[i * 6 + 5] = starPositions[idx2 * 3 + 2];
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
    });
    const constellationLines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(constellationLines);

    // 6. Ambient 3D Polyhedra in deep background
    const cosmosGroup = new THREE.Group();
    scene.add(cosmosGroup);

    const knotGeo = new THREE.TorusKnotGeometry(2.4, 0.22, 90, 16);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    knotMesh.position.set(-14, 8, -18);
    cosmosGroup.add(knotMesh);

    const polyGeo = new THREE.IcosahedronGeometry(2.0, 0);
    const polyMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const polyMesh = new THREE.Mesh(polyGeo, polyMat);
    polyMesh.position.set(15, -12, -15);
    cosmosGroup.add(polyMesh);

    // 7. Mouse & Touch Parallax (Works on Desktop AND Phone)
    let pointerX = 0;
    let pointerY = 0;

    const handleMouseMove = (e) => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleTouchMove = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      const touch = e.touches[0];
      pointerX = (touch.clientX / window.innerWidth) * 2 - 1;
      pointerY = -(touch.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // 8. 60fps Animation Loop (Active on mobile touch and scroll)
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Read window scroll directly for instant mobile scroll response
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollFrac = Math.min(1, Math.max(0, scrollY / maxScroll));

      // As user scrolls down, camera zooms into the cosmic depth
      const targetZ = 22 - scrollFrac * 16;
      const targetX = pointerX * 0.9;
      const targetY = pointerY * 0.7 + scrollFrac * 3.5;

      camera.position.z += (targetZ - camera.position.z) * 0.15;
      camera.position.x += (targetX - camera.position.x) * 0.15;
      camera.position.y += (targetY - camera.position.y) * 0.15;
      camera.lookAt(0, 0, 0);

      // Pulse the colored glowing orbs (like in the user screenshot)
      orbSprites.forEach((item, idx) => {
        const pulse = 1 + Math.sin(elapsed * item.pulseSpeed + idx) * 0.18;
        item.sprite.scale.set(item.baseSize * pulse, item.baseSize * pulse, 1);
        item.sprite.material.opacity = item.baseOpacity * (0.85 + Math.sin(elapsed * 1.5 + idx) * 0.15);
      });

      // Ambient rotations
      starPoints.rotation.y = elapsed * 0.003;
      orbsGroup.rotation.y = elapsed * 0.005;
      knotMesh.rotation.x = elapsed * 0.12;
      knotMesh.rotation.y = elapsed * 0.15;
      polyMesh.rotation.y = -elapsed * 0.14;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      glowTexture.dispose();
      starGeo.dispose();
      starMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      polyGeo.dispose();
      polyMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
}
