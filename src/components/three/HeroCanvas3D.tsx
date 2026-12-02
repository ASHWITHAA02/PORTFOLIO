import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotionAndMobile } from '../../hooks/useReducedMotion';
import { supportsWebGL } from '../../utils/webgl';

export default function HeroCanvas3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglReady] = useState(() => supportsWebGL());
  const { prefersReduced, isMobile } = useReducedMotionAndMobile();
  const showFallback = prefersReduced || isMobile || !webglReady;

  useEffect(() => {
    if (showFallback) return;

    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 9.2);

    // Main spatial core behind/around right-side portrait
    const coreGroup = new THREE.Group();
    coreGroup.position.set(2.25, 0.05, -0.5);
    scene.add(coreGroup);

    // Outer geodesic wireframe shell
    const icoGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x9b6cff,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const outerMesh = new THREE.Mesh(icoGeo, wireframeMat);
    coreGroup.add(outerMesh);

    // Inner sculpted torus knot core
    const knotGeo = new THREE.TorusKnotGeometry(0.88, 0.22, 96, 16);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x131b33,
      emissive: 0x35d5ff,
      emissiveIntensity: 0.28,
      metalness: 0.78,
      roughness: 0.18,
      transparent: true,
      opacity: 0.55,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    coreGroup.add(knotMesh);

    // Dual counter-rotating orbital gyro rings
    const ring1Geo = new THREE.TorusGeometry(2.55, 0.014, 16, 128);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x35d5ff,
      transparent: true,
      opacity: 0.34,
    });
    const orbitalRing1 = new THREE.Mesh(ring1Geo, ring1Mat);
    orbitalRing1.rotation.x = Math.PI * 0.38;
    orbitalRing1.rotation.y = Math.PI * 0.15;
    coreGroup.add(orbitalRing1);

    const ring2Geo = new THREE.TorusGeometry(2.95, 0.011, 16, 128);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xc8b2ff,
      transparent: true,
      opacity: 0.22,
    });
    const orbitalRing2 = new THREE.Mesh(ring2Geo, ring2Mat);
    orbitalRing2.rotation.x = -Math.PI * 0.32;
    orbitalRing2.rotation.y = -Math.PI * 0.22;
    coreGroup.add(orbitalRing2);

    // Orbiting 3D satellite polyhedrons
    const satGeo = new THREE.OctahedronGeometry(0.14, 0);
    const satMatCyan = new THREE.MeshStandardMaterial({
      color: 0x35d5ff,
      emissive: 0x35d5ff,
      emissiveIntensity: 0.65,
      metalness: 0.5,
      roughness: 0.2,
    });
    const satMatViolet = new THREE.MeshStandardMaterial({
      color: 0x9b6cff,
      emissive: 0x9b6cff,
      emissiveIntensity: 0.65,
      metalness: 0.5,
      roughness: 0.2,
    });

    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; tilt: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const sat = new THREE.Mesh(satGeo, i % 2 === 0 ? satMatCyan : satMatViolet);
      coreGroup.add(sat);
      satellites.push({
        mesh: sat,
        radius: 2.4 + (i % 3) * 0.35,
        speed: 0.38 + i * 0.09,
        phase: (i * Math.PI) / 3,
        tilt: (i % 2 === 0 ? 1 : -1) * (0.35 + i * 0.1),
      });
    }

    // Subtle secondary distant wireframe prism on left depth for spatial balance
    const leftPrismGeo = new THREE.OctahedronGeometry(0.9, 0);
    const leftPrismMat = new THREE.MeshBasicMaterial({
      color: 0x35d5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    const leftPrism = new THREE.Mesh(leftPrismGeo, leftPrismMat);
    leftPrism.position.set(-4.6, 1.8, -2.5);
    scene.add(leftPrism);

    // Multi-depth interactive particle field
    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const colorViolet = new THREE.Color(0x9b6cff);
    const colorCyan = new THREE.Color(0x35d5ff);
    const colorLavender = new THREE.Color(0xc8b2ff);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
      const c = i % 3 === 0 ? colorViolet : i % 3 === 1 ? colorCyan : colorLavender;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const pointViolet = new THREE.PointLight(0x9b6cff, 2.8, 20);
    pointViolet.position.set(4.5, 3, 4.5);
    scene.add(pointViolet);
    const pointCyan = new THREE.PointLight(0x35d5ff, 2.2, 20);
    pointCyan.position.set(-3, -2, 4);
    scene.add(pointCyan);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let isVisible = true;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      targetX += (mouseX * 0.55 - targetX) * 0.045;
      targetY += (mouseY * 0.42 - targetY) * 0.045;

      // Subtle camera parallax
      camera.position.x = targetX * 0.45;
      camera.position.y = -targetY * 0.35;
      camera.lookAt(0, 0, 0);

      coreGroup.rotation.y = elapsed * 0.14 + targetX * 0.52;
      coreGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.12 - targetY * 0.35;

      knotMesh.rotation.y = -elapsed * 0.24;
      knotMesh.rotation.x = elapsed * 0.15;
      orbitalRing1.rotation.z = elapsed * 0.22;
      orbitalRing2.rotation.z = -elapsed * 0.16;

      satellites.forEach((s) => {
        const angle = elapsed * s.speed + s.phase;
        s.mesh.position.x = Math.cos(angle) * s.radius;
        s.mesh.position.z = Math.sin(angle) * s.radius;
        s.mesh.position.y = Math.sin(angle * 1.3) * s.tilt;
        s.mesh.rotation.y = elapsed * 1.2;
        s.mesh.rotation.x = elapsed * 0.8;
      });

      leftPrism.rotation.y = elapsed * 0.18;
      leftPrism.rotation.x = elapsed * 0.12;
      leftPrism.position.y = 1.8 + Math.sin(elapsed * 0.6) * 0.22;

      particles.rotation.y = elapsed * 0.025 + targetX * 0.12;
      particles.rotation.x = -targetY * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      icoGeo.dispose();
      wireframeMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satGeo.dispose();
      satMatCyan.dispose();
      satMatViolet.dispose();
      leftPrismGeo.dispose();
      leftPrismMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [showFallback]);

  if (showFallback) {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute right-[8%] top-[18%] h-64 w-64 rounded-full bg-gradient-to-tr from-[#9B6CFF]/20 to-[#35D5FF]/15 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 z-0 opacity-95"
      aria-hidden="true"
    />
  );
}
