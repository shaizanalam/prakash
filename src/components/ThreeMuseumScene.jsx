import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ARTWORKS } from '../data/artworks';
import { Rotate3d, Sun, Sparkles, RefreshCw, ZoomIn } from 'lucide-react';

export default function ThreeMuseumScene({ activeSection = 'hero', scrollProgress = 0 }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const meshesRef = useRef([]);
  const texturesRef = useRef([]);
  const spotlightRef = useRef(null);

  // Camera Target positions for smooth gliding
  const targetCamPos = useRef({ x: 0, y: 0, z: 5 });
  const targetCamRot = useRef({ x: 0, y: 0, z: 0 });

  // User drag rotation for active canvas
  const [isInteracting, setIsInteracting] = useState(false);
  const mousePos = useRef({ x: 0, y: 0 });
  const userRotOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060709, 0.08);
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 5);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);

    // 4. Gallery Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const gallerySpot = new THREE.SpotLight(0xfff3e0, 3.5);
    gallerySpot.position.set(2, 4, 6);
    gallerySpot.angle = Math.PI / 3;
    gallerySpot.penumbra = 0.4;
    gallerySpot.castShadow = true;
    scene.add(gallerySpot);
    spotlightRef.current = gallerySpot;

    const goldFill = new THREE.DirectionalLight(0xd4af37, 1.2);
    goldFill.position.set(-4, -2, 3);
    scene.add(goldFill);

    // 5. Ambient Gold Leaf Particles
    const particleCount = 150;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 20;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.08,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // 6. Preload Artworks & Build 3D Canvases in Space
    const textureLoader = new THREE.TextureLoader();
    const canvasMeshes = [];

    ARTWORKS.slice(0, 4).forEach((art, index) => {
      const texture = textureLoader.load(art.image);
      texture.colorSpace = THREE.SRGBColorSpace;

      const cWidth = 2.4;
      const cHeight = 1.8;
      const cDepth = 0.12;

      const frontMat = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.3,
        metalness: 0.1,
      });

      const sideMat = new THREE.MeshStandardMaterial({
        color: 0x121318,
        roughness: 0.8,
      });

      const materials = [sideMat, sideMat, sideMat, sideMat, frontMat, sideMat];
      const geo = new THREE.BoxGeometry(cWidth, cHeight, cDepth);
      const mesh = new THREE.Mesh(geo, materials);
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      // 3D Frame
      const frameGeo = new THREE.BoxGeometry(cWidth + 0.14, cHeight + 0.14, cDepth + 0.03);
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.85,
        roughness: 0.25,
      });
      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      frameMesh.position.z = -0.01;
      mesh.add(frameMesh);

      // Arrange canvases in 3D Gallery space
      mesh.position.set(index * 4.5, 0, -index * 1.5);
      scene.add(mesh);
      canvasMeshes.push(mesh);
    });

    meshesRef.current = canvasMeshes;

    // 7. Render Loop with Smooth Camera Gliding
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Interpolate camera position
      camera.position.x += (targetCamPos.current.x - camera.position.x) * 0.05;
      camera.position.y += (targetCamPos.current.y - camera.position.y) * 0.05;
      camera.position.z += (targetCamPos.current.z - camera.position.z) * 0.05;

      camera.rotation.x += (targetCamRot.current.x - camera.rotation.x) * 0.05;
      camera.rotation.y += (targetCamRot.current.y - camera.rotation.y) * 0.05;

      // Animate active canvas rotation with user drag
      if (canvasMeshes[0]) {
        canvasMeshes[0].rotation.y = userRotOffset.current.y;
        canvasMeshes[0].rotation.x = userRotOffset.current.x;
      }

      particles.rotation.y += 0.0006;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update 3D Camera Target based on scroll progress or active section
  useEffect(() => {
    if (scrollProgress < 0.2) {
      // Hero: Focus on 1st Canvas (Delhi 60k piece)
      targetCamPos.current = { x: 0.8, y: 0.1, z: 4.8 };
      targetCamRot.current = { x: 0.05, y: -0.15, z: 0 };
    } else if (scrollProgress >= 0.2 && scrollProgress < 0.45) {
      // Delhi Exhibition Showcase: Zoom close to 1st canvas
      targetCamPos.current = { x: 0, y: 0, z: 3.6 };
      targetCamRot.current = { x: 0.1, y: 0, z: 0 };
    } else if (scrollProgress >= 0.45 && scrollProgress < 0.7) {
      // Manipur Collection: Focus on 2nd Canvas
      targetCamPos.current = { x: 4.5, y: 0, z: 4.2 };
      targetCamRot.current = { x: 0, y: 0.1, z: 0 };
    } else {
      // Raipur & Wall View: Focus on 3rd Canvas
      targetCamPos.current = { x: 9.0, y: 0, z: 4.5 };
      targetCamRot.current = { x: -0.05, y: -0.1, z: 0 };
    }
  }, [scrollProgress, activeSection]);

  // Mouse Drag handlers
  const handleMouseDown = (e) => {
    setIsInteracting(true);
    mousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isInteracting) return;
    const dx = e.clientX - mousePos.current.x;
    const dy = e.clientY - mousePos.current.y;

    userRotOffset.current.y += dx * 0.005;
    userRotOffset.current.x += dy * 0.005;

    mousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsInteracting(false);
  };

  return (
    <div 
      className="fixed inset-0 z-0 pointer-events-auto overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}
