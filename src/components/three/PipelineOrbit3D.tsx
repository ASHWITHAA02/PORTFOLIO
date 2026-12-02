import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles } from 'lucide-react';
import { useReducedMotionAndMobile } from '../../hooks/useReducedMotion';
import { supportsWebGL } from '../../utils/webgl';

interface PipelineOrbit3DProps {
  activeStage: number;
}

const stageColors = [0xc8b2ff, 0x9b6cff, 0x35d5ff, 0x8ae8ff, 0x34d399];

export default function PipelineOrbit3D({ activeStage }: PipelineOrbit3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef(activeStage);
  const [webglReady] = useState(() => supportsWebGL());
  const { prefersReduced, isMobile } = useReducedMotionAndMobile();
  const showFallback = prefersReduced || isMobile || !webglReady;

  useEffect(() => {
    stageRef.current = activeStage;
  }, [activeStage]);

  useEffect(() => {
    if (showFallback) return;
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    const width = container.clientWidth || 160;
    const height = container.clientHeight || 160;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 40);
    camera.position.z = 4.5;

    const group = new THREE.Group();
    scene.add(group);

    // Sculpted dodecahedron core
    const coreGeo = new THREE.DodecahedronGeometry(0.85, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x101626,
      emissive: stageColors[0],
      emissiveIntensity: 0.48,
      metalness: 0.72,
      roughness: 0.2,
      transparent: true,
      opacity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.18, 0));
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x35d5ff,
      transparent: true,
      opacity: 0.55,
    });
    const wireShell = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wireShell);

    const ringGeo = new THREE.TorusGeometry(1.45, 0.02, 16, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x9b6cff,
      transparent: true,
      opacity: 0.65,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.36;
    group.add(ring);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const light1 = new THREE.PointLight(0x9b6cff, 2.5, 12);
    light1.position.set(2.5, 2.5, 3);
    scene.add(light1);
    const light2 = new THREE.PointLight(0x35d5ff, 2.2, 12);
    light2.position.set(-2.5, -2, 3);
    scene.add(light2);

    let isVisible = false;
    let rafId = 0;
    const currentColor = new THREE.Color(stageColors[0]);
    const targetColor = new THREE.Color(stageColors[0]);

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
      const stageIdx = stageRef.current;
      targetColor.setHex(stageColors[stageIdx % stageColors.length]);
      currentColor.lerp(targetColor, 0.08);
      coreMat.emissive.copy(currentColor);
      wireMat.color.copy(currentColor);

      const speedBoost = 1 + stageIdx * 0.25;
      coreMesh.rotation.y = t * 0.55 * speedBoost;
      coreMesh.rotation.x = Math.sin(t * 0.8) * 0.25;
      wireShell.rotation.y = -t * 0.35 * speedBoost;
      wireShell.rotation.z = t * 0.2;
      ring.rotation.z = t * 0.6 * speedBoost;
      ring.rotation.y = Math.cos(t * 0.5) * 0.3;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [showFallback]);

  if (showFallback) {
    return (
      <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#9B6CFF]/35 bg-[#101626]/80">
        <Sparkles className="h-8 w-8 text-[#35D5FF]" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="h-32 w-32 shrink-0 sm:h-36 sm:w-36"
      aria-label="3D interactive workflow stage core"
    />
  );
}
