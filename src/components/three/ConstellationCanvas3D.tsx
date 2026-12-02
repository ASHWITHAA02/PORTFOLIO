import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotionAndMobile } from '../../hooks/useReducedMotion';
import { supportsWebGL } from '../../utils/webgl';

export default function ConstellationCanvas3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const { prefersReduced, isMobile } = useReducedMotionAndMobile();

  useEffect(() => {
    if (prefersReduced || isMobile || !supportsWebGL()) return;
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 11;

    // 3D Spherical Tech Lattice + Floating Constellation Nodes
    const nodeCount = 46;
    const nodePositions: THREE.Vector3[] = [];
    const pointArray = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      // Distribute in an organic 3D elliptical cloud + spherical shell
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const rx = 5.4 + (i % 3) * 0.7;
      const ry = 3.1 + (i % 2) * 0.5;
      const rz = 2.6;
      const v = new THREE.Vector3(
        rx * Math.sin(phi) * Math.cos(theta),
        ry * Math.cos(phi),
        rz * Math.sin(phi) * Math.sin(theta)
      );
      nodePositions.push(v);
      pointArray[i * 3] = v.x;
      pointArray[i * 3 + 1] = v.y;
      pointArray[i * 3 + 2] = v.z;
    }

    const lineCoords: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 3.4) {
          lineCoords.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
        }
      }
    }

    const constellationGroup = new THREE.Group();
    scene.add(constellationGroup);

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(pointArray, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0x35d5ff,
      size: 0.095,
      transparent: true,
      opacity: 0.65,
    });
    constellationGroup.add(new THREE.Points(pointsGeo, pointsMat));

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    const linesMat = new THREE.LineBasicMaterial({
      color: 0x9b6cff,
      transparent: true,
      opacity: 0.22,
    });
    constellationGroup.add(new THREE.LineSegments(linesGeo, linesMat));

    // Subtle outer 3D wireframe sphere cage
    const sphereGeo = new THREE.SphereGeometry(4.4, 18, 12);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x9b6cff,
      wireframe: true,
      transparent: true,
      opacity: 0.055,
    });
    const sphereCage = new THREE.Mesh(sphereGeo, sphereMat);
    constellationGroup.add(sphereCage);

    let mouseX = 0;
    let mouseY = 0;
    let isVisible = false;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.55;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.38;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;
      const t = clock.getElapsedTime();
      constellationGroup.rotation.y +=
        (mouseX + t * 0.06 - constellationGroup.rotation.y) * 0.03;
      constellationGroup.rotation.x +=
        (-mouseY + Math.cos(t * 0.14) * 0.08 - constellationGroup.rotation.x) * 0.03;
      sphereCage.rotation.y = -t * 0.04;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('resize', handleResize);
      pointsGeo.dispose();
      pointsMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReduced, isMobile]);

  if (prefersReduced || isMobile) return null;

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 z-0 opacity-85"
      aria-hidden="true"
    />
  );
}
