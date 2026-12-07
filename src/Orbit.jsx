import { useEffect, useRef, useState } from 'react';

export function Orbit({ enabled }) {
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setReady(false);
      return;
    }

    let cancelled = false;
    let dispose = () => {};
    const canvas = canvasRef.current;

    async function start() {
      let THREE;
      try {
        THREE = await import('three');
      } catch {
        return;
      }
      if (cancelled) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
      } catch {
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
      camera.position.z = 8;
      const group = new THREE.Group();
      scene.add(group);

      const count = window.innerWidth < 700 ? 520 : 1400;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2;
        const radius = Math.sqrt(1 - y * y);
        const angle = i * Math.PI * (3 - Math.sqrt(5));
        const wave = 1 + .08 * Math.sin(angle * 3 + y * 9);
        positions[i * 3] = Math.cos(angle) * radius * 2.08 * wave;
        positions[i * 3 + 1] = y * 2.08;
        positions[i * 3 + 2] = Math.sin(angle) * radius * 2.08 * wave;
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pointMaterial = new THREE.PointsMaterial({ color: 0xe3eed0, size: .025, transparent: true, opacity: .82, depthWrite: false });
      group.add(new THREE.Points(geometry, pointMaterial));

      const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xbdd3a8, transparent: true, opacity: .52, depthWrite: false });
      const rings = [
        new THREE.Mesh(new THREE.TorusGeometry(2.48, .008, 4, 180), ringMaterial),
        new THREE.Mesh(new THREE.TorusGeometry(2.65, .005, 4, 180), ringMaterial),
      ];
      rings[0].rotation.set(.48, .15, .52);
      rings[1].rotation.set(-.32, .6, -.31);
      rings.forEach(ring => group.add(ring));

      const target = { x: 0, y: 0 };
      function onPointer(event) {
        const rect = canvas.getBoundingClientRect();
        target.x = ((event.clientX - rect.left) / rect.width - .5) * .28;
        target.y = ((event.clientY - rect.top) / rect.height - .5) * .2;
      }
      function onLeave() { target.x = 0; target.y = 0; }
      function onContextLost(event) {
        event.preventDefault();
        renderer.setAnimationLoop(null);
        setReady(false);
      }
      function resize() {
        const { width, height } = canvas.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }
      const resizeObserver = new ResizeObserver(resize);
      const intersectionObserver = new IntersectionObserver(([entry]) => {
        renderer.setAnimationLoop(entry.isIntersecting ? draw : null);
      }, { threshold: .05 });
      let previous = 0;
      function draw(time) {
        const delta = Math.min(40, time - previous || 16);
        previous = time;
        group.rotation.y += delta * .00011;
        group.rotation.x += (target.y - group.rotation.x) * .025;
        group.rotation.z += (target.x - group.rotation.z) * .025;
        renderer.render(scene, camera);
      }

      resizeObserver.observe(canvas);
      intersectionObserver.observe(canvas);
      canvas.addEventListener('pointermove', onPointer, { passive: true });
      canvas.addEventListener('pointerleave', onLeave);
      canvas.addEventListener('webglcontextlost', onContextLost);
      resize();
      setReady(true);

      dispose = () => {
        renderer.setAnimationLoop(null);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        canvas.removeEventListener('pointermove', onPointer);
        canvas.removeEventListener('pointerleave', onLeave);
        canvas.removeEventListener('webglcontextlost', onContextLost);
        geometry.dispose();
        rings.forEach(ring => ring.geometry.dispose());
        pointMaterial.dispose();
        ringMaterial.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
      };
    }

    start();
    return () => { cancelled = true; dispose(); };
  }, [enabled]);

  return <div className="orbit-scene" aria-hidden="true">
    <div className={'orbit-fallback' + (ready ? ' orbit-hidden' : '')}><i/><i/><i/></div>
    <canvas ref={canvasRef} className={'orbit-canvas' + (ready ? ' orbit-ready' : '')}/>
  </div>;
}
