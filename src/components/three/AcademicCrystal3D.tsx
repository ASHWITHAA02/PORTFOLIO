import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GraduationCap } from 'lucide-react';
import { useReducedMotionAndMobile } from '../../hooks/useReducedMotion';
import { supportsWebGL } from '../../utils/webgl';

export default function AcademicCrystal3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglReady] = useState(() => supportsWebGL());
  const { prefersReduced, isMobile } = useReducedMotionAndMobile();
  const showFallback = prefersReduced || isMobile || !webglReady;

  useEffect(() => {
    if (showFallback) return;

    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    const width = container.clientWidth || 260;
    const height = container.clientHeight || 260;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.z = 5.6;

    const group = new THREE.Group();
    scene.add(group);

    // Inner faceted academic crystal
    const crystalGeo = new THREE.OctahedronGeometry(1.12, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x1a2342,
      emissive: 0x9b6cff,
      emissiveIntensity: 0.35,
      metalness: 0.78,
      roughness: 0.18,
      transparent: true,
      opacity: 0.9,
    });
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    group.add(crystal);

    const edgesGeo = new THREE.EdgesGeometry(crystalGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x35d5ff,
      transparent: true,
      opacity: 0.85,
    });
    crystal.add(new THREE.LineSegments(edgesGeo, edgesMat));

    // Dual orbital rings + orbiting knowledge spheres
    const ring1Geo = new THREE.TorusGeometry(1.68, 0.02, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x9b6cff,
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.35;
    ring1.rotation.y = Math.PI * 0.2;
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.96, 0.015, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x35d5ff,
      transparent: true,
      opacity: 0.42,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.3;
    group.add(ring2);

    const nodeGeo = new THREE.SphereGeometry(0.08, 12, 12);
    const nodeMat1 = new THREE.MeshBasicMaterial({ color: 0x35d5ff });
    const nodeMat2 = new THREE.MeshBasicMaterial({ color: 0xc8b2ff });
    const sat1 = new THREE.Mesh(nodeGeo, nodeMat1);
    const sat2 = new THREE.Mesh(nodeGeo, nodeMat2);
    ring1.add(sat1);
    ring2.add(sat2);

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const l1 = new THREE.PointLight(0x9b6cff, 2.8, 14);
    l1.position.set(3, 3, 4);
    scene.add(l1);
    const l2 = new THREE.PointLight(0x35d5ff, 2.4, 14);
    l2.position.set(-3, -2, 3);
    scene.add(l2);

    // Interactive drag + hover rotation
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let isVisible = false;
    let rafId = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      dragVelY = (e.clientX - prevX) * 0.012;
      dragVelX = (e.clientY - prevY) * 0.012;
      group.rotation.y += dragVelY;
      group.rotation.x += dragVelX;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const el = renderer.domElement;
    el.style.cursor = 'grab';
    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;
      const t = clock.getElapsedTime();

      if (!isDragging) {
        dragVelX *= 0.94;
        dragVelY *= 0.94;
        group.rotation.y += dragVelY;
        group.rotation.x += dragVelX;
      }

      crystal.rotation.y = t * 0.42;
      crystal.rotation.x = Math.sin(t * 0.6) * 0.16;
      crystal.position.y = Math.sin(t * 1.1) * 0.08;
      ring1.rotation.z = t * 0.35;
      ring2.rotation.z = -t * 0.25;

      sat1.position.set(1.68, 0, 0);
      sat2.position.set(-1.96, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      crystalGeo.dispose();
      crystalMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeo.dispose();
      nodeMat1.dispose();
      nodeMat2.dispose();
      renderer.dispose();
      if (el.parentNode === container) {
        container.removeChild(el);
      }
    };
  }, [showFallback]);

  if (showFallback) {
    return (
      <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[#9B6CFF]/30 bg-gradient-to-br from-[#9B6CFF]/15 via-[#101626] to-[#35D5FF]/15 shadow-[0_0_45px_rgba(155,108,255,0.2)]">
        <div className="absolute inset-3 rounded-full border border-dashed border-[#35D5FF]/30" />
        <GraduationCap className="h-14 w-14 text-[#C8B2FF]" />
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={mountRef}
        className="h-56 w-56 sm:h-64 sm:w-64"
        title="Drag to rotate 3D academic crystal"
        aria-label="Interactive 3D academic geometric emblem — drag to rotate"
      />
      <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[#6B7A99]">
        Interactive 3D • Drag to Rotate
      </span>
    </div>
  );
}
