import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

interface Background3DProps {
  interactive?: boolean;
}

export const Background3D: React.FC<Background3DProps> = ({ interactive = true }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const isLight = theme === 'light';

    // 1. Scene & Depth Fog matching active theme
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(isLight ? 0xf8fafc : 0x030712, isLight ? 0.032 : 0.038);

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 22;

    // 3. Renderer with power optimization
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'low-power'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(isLight ? 0xf8fafc : 0x030712, 0); // Transparent so CSS background gradients shine through

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // 4. Particle Constellation Network & Geometric Mesh
    const particleCount = 130;
    const maxDistance = 5.4;
    const coords = new Float32Array(particleCount * 3);
    const velocities: { x: number; y: number; z: number }[] = [];
    const colors = new Float32Array(particleCount * 3);

    // Colors tailored for 3D depth in both light and dark modes
    const emeraldColor = isLight ? new THREE.Color(0x059669) : new THREE.Color(0x10b981);
    const cyanColor = isLight ? new THREE.Color(0x0284c7) : new THREE.Color(0x38bdf8);
    const tealColor = isLight ? new THREE.Color(0x0d9488) : new THREE.Color(0x14b8a6);

    const bounds = { x: 26, y: 18, z: 14 };

    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      coords[idx] = (Math.random() - 0.5) * bounds.x * 2;
      coords[idx + 1] = (Math.random() - 0.5) * bounds.y * 2;
      coords[idx + 2] = (Math.random() - 0.5) * bounds.z * 2;

      velocities.push({
        x: (Math.random() - 0.5) * 0.014,
        y: (Math.random() - 0.5) * 0.014,
        z: (Math.random() - 0.5) * 0.01
      });

      const r = Math.random();
      let chosenColor = emeraldColor;
      if (r > 0.65) chosenColor = cyanColor;
      else if (r > 0.35) chosenColor = tealColor;

      colors[idx] = chosenColor.r;
      colors[idx + 1] = chosenColor.g;
      colors[idx + 2] = chosenColor.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(coords, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: isLight ? 0.35 : 0.28,
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.8 : 0.75,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleSystem);

    // Line segments for plexus connections
    const maxLines = (particleCount * (particleCount - 1)) / 2;
    const linePositions = new Float32Array(maxLines * 6);
    const lineColors = new Float32Array(maxLines * 6);

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage));
    linesGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage));

    const linesMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.26 : 0.35,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    });

    const linesMesh = new THREE.LineSegments(linesGeo, linesMat);
    scene.add(linesMesh);

    // 5. Floating Geometric Mesh Objects (Tumbling Polyhedra in Spatial 3D Depth)
    const geometricGroup = new THREE.Group();
    scene.add(geometricGroup);

    // Deep Icosahedron Wireframe
    const icoGeo = new THREE.IcosahedronGeometry(4.2, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: isLight ? 0x059669 : 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.16 : 0.12
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    icoMesh.position.set(-16, 7, -8);
    geometricGroup.add(icoMesh);

    // Deep Octahedron Wireframe
    const octGeo = new THREE.OctahedronGeometry(3.2, 0);
    const octMat = new THREE.MeshBasicMaterial({
      color: isLight ? 0x0284c7 : 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.14 : 0.1
    });
    const octMesh = new THREE.Mesh(octGeo, octMat);
    octMesh.position.set(18, -6, -6);
    geometricGroup.add(octMesh);

    // Deep Torus Wireframe
    const torusGeo = new THREE.TorusGeometry(3.5, 0.4, 8, 32);
    const torusMat = new THREE.MeshBasicMaterial({
      color: isLight ? 0x0d9488 : 0x059669,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.12 : 0.08
    });
    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    torusMesh.position.set(0, -12, -10);
    torusMesh.rotation.x = Math.PI / 3;
    geometricGroup.add(torusMesh);

    // 6. Interactive Parallax and Dynamic Scroll Zoom Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollY = 0;
    let targetScrollY = 0;
    let prevScrollY = typeof window !== 'undefined' ? window.scrollY || 0 : 0;
    let scrollVelocity = 0;
    let currentCameraZ = 20;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const currentScrollY = window.scrollY || window.pageYOffset;
      const delta = currentScrollY - prevScrollY;
      scrollVelocity += Math.sign(delta) * Math.min(Math.abs(delta) * 0.03, 3.0);
      prevScrollY = currentScrollY;
      targetScrollY = currentScrollY;
    };

    const onWheel = (e: WheelEvent) => {
      const wheelImpulse = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY) * 0.015, 2.0);
      scrollVelocity += wheelImpulse;
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const delta = touchStartY - e.touches[0].clientY;
        scrollVelocity += Math.sign(delta) * Math.min(Math.abs(delta) * 0.03, 2.0);
        touchStartY = e.touches[0].clientY;
      }
    };

    if (interactive) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('wheel', onWheel, { passive: true });
      window.addEventListener('touchstart', onTouchStart, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: true });
    }

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', onResize);

    // 7. Page Visibility API
    let isVisible = true;
    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // 8. Animation Loop
    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      // Smooth mouse lerp
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Smooth scroll lerp
      scrollY += (targetScrollY - scrollY) * 0.08;

      // Dampen scroll velocity
      scrollVelocity *= 0.92;

      // Dynamic zoom target based on scroll impulse
      const targetZoomZ = 20 + scrollVelocity * 2.5;
      currentCameraZ += (targetZoomZ - currentCameraZ) * 0.08;
      camera.position.z = Math.max(14, Math.min(28, currentCameraZ));

      // Parallax camera rotation
      camera.position.x = mouseX * 2.8;
      camera.position.y = mouseY * 2.2 - scrollY * 0.003;
      camera.lookAt(0, -scrollY * 0.003, 0);

      // Rotate geometric wireframe group
      geometricGroup.rotation.y += 0.0025;
      geometricGroup.rotation.x += 0.0015;
      icoMesh.rotation.y += 0.004;
      octMesh.rotation.x += 0.005;
      torusMesh.rotation.z += 0.003;

      // Particle update & lines calculation
      const posAttr = particlesGeo.attributes.position as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;

      let lineIdx = 0;
      let colorIdx = 0;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;

        // Apply velocity
        posArr[i3] += velocities[i].x;
        posArr[i3 + 1] += velocities[i].y;
        posArr[i3 + 2] += velocities[i].z;

        // Bounce back inside bounds
        if (posArr[i3] > bounds.x || posArr[i3] < -bounds.x) velocities[i].x *= -1;
        if (posArr[i3 + 1] > bounds.y || posArr[i3 + 1] < -bounds.y) velocities[i].y *= -1;
        if (posArr[i3 + 2] > bounds.z || posArr[i3 + 2] < -bounds.z) velocities[i].z *= -1;

        // Check distance to subsequent particles for connecting lines
        for (let j = i + 1; j < particleCount; j++) {
          const j3 = j * 3;
          const dx = posArr[i3] - posArr[j3];
          const dy = posArr[i3 + 1] - posArr[j3 + 1];
          const dz = posArr[i3 + 2] - posArr[j3 + 2];
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistance * maxDistance) {
            const alpha = 1.0 - Math.sqrt(distSq) / maxDistance;

            linePositions[lineIdx++] = posArr[i3];
            linePositions[lineIdx++] = posArr[i3 + 1];
            linePositions[lineIdx++] = posArr[i3 + 2];

            linePositions[lineIdx++] = posArr[j3];
            linePositions[lineIdx++] = posArr[j3 + 1];
            linePositions[lineIdx++] = posArr[j3 + 2];

            // Color gradient between connected nodes
            lineColors[colorIdx++] = colors[i3] * alpha;
            lineColors[colorIdx++] = colors[i3 + 1] * alpha;
            lineColors[colorIdx++] = colors[i3 + 2] * alpha;

            lineColors[colorIdx++] = colors[j3] * alpha;
            lineColors[colorIdx++] = colors[j3 + 1] * alpha;
            lineColors[colorIdx++] = colors[j3 + 2] * alpha;
          }
        }
      }

      posAttr.needsUpdate = true;

      const linesPosAttr = linesGeo.attributes.position as THREE.BufferAttribute;
      const linesColAttr = linesGeo.attributes.color as THREE.BufferAttribute;
      linesPosAttr.needsUpdate = true;
      linesColAttr.needsUpdate = true;
      linesGeo.setDrawRange(0, lineIdx / 3);

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('visibilitychange', onVisibilityChange);
      if (interactive) {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('wheel', onWheel);
        window.removeEventListener('touchstart', onTouchStart);
        window.removeEventListener('touchmove', onTouchMove);
      }
      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      particlesGeo.dispose();
      particlesMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      octGeo.dispose();
      octMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      renderer.dispose();
    };
  }, [interactive, theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-700 opacity-90"
    />
  );
};
