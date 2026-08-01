import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ARTWORKS } from '../data/artworks';

export default function ThreeScrollJourney({ scrollProgress = 0, currentArtworkIndex = 0 }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const meshRef = useRef(null);
  const texturesRef = useRef([]);
  const spotlightRef = useRef(null);
  const frameMeshRef = useRef(null);

  // Target values for smooth interpolation
  const targetPos = useRef({ x: 1.2, y: 0, z: 0 });
  const targetRot = useRef({ x: 0.1, y: -0.2, z: 0 });
  const targetScale = useRef(1);

  const [isInteracting, setIsInteracting] = useState(false);
  const mousePos = useRef({ x: 0, y: 0 });
  const userRotOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();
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

    // 4. Lighting System
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const mainSpot = new THREE.SpotLight(0xfff5e6, 3.0);
    mainSpot.position.set(4, 5, 6);
    mainSpot.angle = Math.PI / 3;
    mainSpot.penumbra = 0.4;
    mainSpot.castShadow = true;
    scene.add(mainSpot);
    spotlightRef.current = mainSpot;

    const fillLight = new THREE.DirectionalLight(0xc5a059, 1.2);
    fillLight.position.set(-4, -3, 3);
    scene.add(fillLight);

    // 5. Preload Artwork Textures
    const textureLoader = new THREE.TextureLoader();
    const loadedTextures = ARTWORKS.map(art => {
      const tex = textureLoader.load(art.image);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    });
    texturesRef.current = loadedTextures;

    // 6. Create 3D Canvas Box Geometry & Materials
    const canvasWidth = 2.4;
    const canvasHeight = 1.8;
    const canvasDepth = 0.14;

    const frontMaterial = new THREE.MeshStandardMaterial({
      map: loadedTextures[0],
      roughness: 0.3,
      metalness: 0.15,
    });

    const sideMaterial = new THREE.MeshStandardMaterial({
      color: 0x141418,
      roughness: 0.8,
    });

    // Signature text material on back of canvas
    const backMaterial = new THREE.MeshStandardMaterial({
      color: 0x1c1a16,
      roughness: 0.9,
    });

    const materials = [
      sideMaterial, sideMaterial, sideMaterial, sideMaterial, frontMaterial, backMaterial
    ];

    const geometry = new THREE.BoxGeometry(canvasWidth, canvasHeight, canvasDepth);
    const canvasMesh = new THREE.Mesh(geometry, materials);
    canvasMesh.castShadow = true;
    canvasMesh.receiveShadow = true;
    scene.add(canvasMesh);
    meshRef.current = canvasMesh;

    // 7. Add 3D Gilded Gold Frame
    const frameThickness = 0.15;
    const frameGeo = new THREE.BoxGeometry(
      canvasWidth + frameThickness,
      canvasHeight + frameThickness,
      canvasDepth + 0.04
    );
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0xc5a059, // 24K Burnished Gold
      roughness: 0.25,
      metalness: 0.85,
    });
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.position.z = -0.02;
    canvasMesh.add(frameMesh);
    frameMeshRef.current = frameMesh;

    // 8. Animation Loop with Smooth Interpolation
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (meshRef.current) {
        // Interpolate position
        meshRef.current.position.x += (targetPos.current.x - meshRef.current.position.x) * 0.06;
        meshRef.current.position.y += (targetPos.current.y - meshRef.current.position.y) * 0.06;
        meshRef.current.position.z += (targetPos.current.z - meshRef.current.position.z) * 0.06;

        // Interpolate rotation (adding user mouse drag offset)
        const finalRotX = targetRot.current.x + userRotOffset.current.x;
        const finalRotY = targetRot.current.y + userRotOffset.current.y;

        meshRef.current.rotation.x += (finalRotX - meshRef.current.rotation.x) * 0.06;
        meshRef.current.rotation.y += (finalRotY - meshRef.current.rotation.y) * 0.06;
        meshRef.current.rotation.z += (targetRot.current.z - meshRef.current.rotation.z) * 0.06;

        // Interpolate scale
        const curScale = meshRef.current.scale.x;
        const newScale = curScale + (targetScale.current - curScale) * 0.06;
        meshRef.current.scale.set(newScale, newScale, newScale);

        // Idle float motion
        if (!isInteracting) {
          meshRef.current.position.y += Math.sin(Date.now() * 0.0015) * 0.002;
        }
      }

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

  // Update texture when currentArtworkIndex changes
  useEffect(() => {
    if (meshRef.current && texturesRef.current[currentArtworkIndex]) {
      meshRef.current.material[4].map = texturesRef.current[currentArtworkIndex];
      meshRef.current.material[4].needsUpdate = true;
    }
  }, [currentArtworkIndex]);

  // Update 3D Canvas Position & Rotation based on scroll progress (0.0 to 1.0)
  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    if (scrollProgress < 0.18) {
      // Hero Stage: Floating top-right showcase
      targetPos.current = { x: isMobile ? 0 : 1.3, y: isMobile ? -0.8 : 0.1, z: 0 };
      targetRot.current = { x: 0.1, y: -0.25, z: 0.02 };
      targetScale.current = isMobile ? 0.75 : 1.0;
    } else if (scrollProgress >= 0.18 && scrollProgress < 0.38) {
      // Delhi Exhibition Showcase (60k Milestone): Big center stage tilt
      targetPos.current = { x: 0, y: 0.1, z: 0.5 };
      targetRot.current = { x: 0.25, y: 0.1, z: -0.05 };
      targetScale.current = isMobile ? 0.85 : 1.25;
    } else if (scrollProgress >= 0.38 && scrollProgress < 0.58) {
      // Manipur Heritage Stage: Left side alignment
      targetPos.current = { x: isMobile ? 0 : -1.4, y: 0, z: 0 };
      targetRot.current = { x: 0.05, y: 0.35, z: 0.05 };
      targetScale.current = isMobile ? 0.75 : 1.05;
    } else if (scrollProgress >= 0.58 && scrollProgress < 0.78) {
      // Raipur Studio Stage: Right side rotation flip
      targetPos.current = { x: isMobile ? 0 : 1.3, y: 0, z: 0 };
      targetRot.current = { x: -0.15, y: -0.4, z: -0.05 };
      targetScale.current = isMobile ? 0.75 : 1.0;
    } else if (scrollProgress >= 0.78 && scrollProgress < 0.92) {
      // Virtual Wall Stage: Fits directly into the room wall frame
      targetPos.current = { x: isMobile ? 0 : 0.8, y: 0.2, z: 0.2 };
      targetRot.current = { x: 0, y: 0, z: 0 };
      targetScale.current = isMobile ? 0.7 : 0.95;
    } else {
      // Footer / Commission Stage: Lower right dock
      targetPos.current = { x: isMobile ? 0 : 1.2, y: -0.5, z: -0.5 };
      targetRot.current = { x: 0.1, y: -0.2, z: 0 };
      targetScale.current = 0.7;
    }
  }, [scrollProgress]);

  // Mouse drag handling for user 3D inspection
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
      className="fixed inset-0 pointer-events-auto z-10 overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{ pointerEvents: isInteracting ? 'auto' : 'none' }}
    >
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}
