import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Rotate3d, Sun, Sparkles, RefreshCw } from 'lucide-react';

export default function ThreeArtCanvas({ imageUrl, title, frameStyle = 'gold', aspect = 1.33 }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const meshRef = useRef(null);
  const frameMeshRef = useRef(null);
  const spotlightRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const targetRotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 4.2;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // 4. Lighting setup (Gallery Spotlight atmosphere)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const mainSpotlight = new THREE.SpotLight(0xfff0dd, 2.5);
    mainSpotlight.position.set(3, 4, 5);
    mainSpotlight.angle = Math.PI / 4;
    mainSpotlight.penumbra = 0.5;
    mainSpotlight.castShadow = true;
    scene.add(mainSpotlight);
    spotlightRef.current = mainSpotlight;

    const fillLight = new THREE.DirectionalLight(0xd4af37, 1.0);
    fillLight.position.set(-3, -2, 3);
    scene.add(fillLight);

    // 5. Load Texture & Create 3D Canvas Mesh
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(imageUrl, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;

      const canvasWidth = 2.4;
      const canvasHeight = canvasWidth / aspect;
      const canvasDepth = 0.12; // Realistic 3D canvas depth

      // Front art face material
      const frontMaterial = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.35,
        metalness: 0.1,
        bumpScale: 0.02
      });

      // Side/back linen canvas materials
      const sideMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a1e,
        roughness: 0.8,
      });

      const materials = [
        sideMaterial, // Right
        sideMaterial, // Left
        sideMaterial, // Top
        sideMaterial, // Bottom
        frontMaterial, // Front (Painting)
        sideMaterial  // Back
      ];

      const geometry = new THREE.BoxGeometry(canvasWidth, canvasHeight, canvasDepth);
      const mesh = new THREE.Mesh(geometry, materials);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      meshRef.current = mesh;

      // 6. Frame Mesh creation (Gold, Black, or None)
      if (frameStyle !== 'none') {
        const frameThickness = 0.14;
        const frameDepth = 0.16;
        const frameGeo = new THREE.BoxGeometry(
          canvasWidth + frameThickness, 
          canvasHeight + frameThickness, 
          frameDepth
        );

        let frameMat;
        if (frameStyle === 'gold') {
          frameMat = new THREE.MeshStandardMaterial({
            color: 0xd4af37,
            roughness: 0.3,
            metalness: 0.8,
          });
        } else {
          frameMat = new THREE.MeshStandardMaterial({
            color: 0x111115,
            roughness: 0.5,
            metalness: 0.3,
          });
        }

        const frameMesh = new THREE.Mesh(frameGeo, frameMat);
        frameMesh.position.z = -0.02;
        mesh.add(frameMesh);
        frameMeshRef.current = frameMesh;
      }
    });

    // 7. Animation Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (meshRef.current) {
        // Smooth rotation interpolation
        meshRef.current.rotation.y += (targetRotation.current.y - meshRef.current.rotation.y) * 0.08;
        meshRef.current.rotation.x += (targetRotation.current.x - meshRef.current.rotation.x) * 0.08;

        // Gentle ambient floating idle motion
        if (!isDragging) {
          meshRef.current.position.y = Math.sin(Date.now() * 0.0015) * 0.05;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // 8. Resize Handler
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
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [imageUrl, frameStyle, aspect]);

  // Mouse / Touch 3D Drag Handling
  const handleMouseDown = (e) => {
    setIsDragging(true);
    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) {
      // Subtle cursor spotlight parallax
      if (mountRef.current && spotlightRef.current) {
        const rect = mountRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 4 - 2;
        const y = -((e.clientY - rect.top) / rect.height) * 4 + 2;
        spotlightRef.current.position.x = x + 3;
        spotlightRef.current.position.y = y + 4;
      }
      return;
    }

    const deltaX = e.clientX - previousMousePosition.current.x;
    const deltaY = e.clientY - previousMousePosition.current.y;

    targetRotation.current.y += deltaX * 0.008;
    targetRotation.current.x += deltaY * 0.008;

    // Clamp vertical tilt
    targetRotation.current.x = Math.max(-0.6, Math.min(0.6, targetRotation.current.x));

    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleReset = () => {
    targetRotation.current = { x: 0, y: 0 };
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[480px] rounded-2xl bg-gradient-to-b from-zinc-950 via-zinc-900 to-black border border-amber-500/30 overflow-hidden shadow-2xl group cursor-grab active:cursor-grabbing">
      
      {/* 3D WebGL Canvas Container */}
      <div 
        ref={mountRef} 
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="w-full h-full"
      />

      {/* Top Controls Overlay */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none z-10">
        <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-amber-500/30 text-amber-300 text-xs font-medium flex items-center gap-1.5">
          <Rotate3d className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>Interactive 3D Canvas (Drag to Rotate)</span>
        </div>

        <button
          onClick={handleReset}
          className="pointer-events-auto bg-black/70 backdrop-blur-md p-2 rounded-full border border-zinc-700 text-gray-300 hover:text-amber-400 transition-colors"
          title="Reset 3D Orientation"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bottom Title & Spotlighting */}
      <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md border border-amber-500/20 p-3 rounded-xl flex items-center justify-between text-xs">
        <div>
          <span className="font-serif font-bold text-amber-300 text-sm block">{title}</span>
          <span className="text-gray-400 text-[11px]">3D WebGL Textured Canvas • Prakash Chand</span>
        </div>
        <div className="flex items-center gap-1 text-amber-400 font-mono text-[11px]">
          <Sparkles className="w-3.5 h-3.5" /> 3D Gallery View
        </div>
      </div>

    </div>
  );
}
