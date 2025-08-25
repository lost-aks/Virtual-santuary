import { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function BeachScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x87CEEB, 20, 100);
    scene.background = new THREE.Color(0x87CEEB);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 3, 8);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0);
    directionalLight.position.set(20, 20, 10);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // Beach sand
    const sandGeometry = new THREE.PlaneGeometry(200, 100);
    const sandMaterial = new THREE.MeshLambertMaterial({ color: 0xF5DEB3 });
    const sand = new THREE.Mesh(sandGeometry, sandMaterial);
    sand.rotation.x = -Math.PI / 2;
    sand.receiveShadow = true;
    scene.add(sand);

    // Ocean
    const oceanGeometry = new THREE.PlaneGeometry(200, 100);
    const oceanMaterial = new THREE.MeshLambertMaterial({ 
      color: 0x006994,
      transparent: true,
      opacity: 0.8
    });
    const ocean = new THREE.Mesh(oceanGeometry, oceanMaterial);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.z = -30;
    scene.add(ocean);

    // Palm trees
    const createPalmTree = (x: number, z: number) => {
      const group = new THREE.Group();

      // Trunk
      const trunkGeometry = new THREE.CylinderGeometry(0.1, 0.15, 4, 8);
      const trunkMaterial = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
      const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
      trunk.position.y = 2;
      trunk.castShadow = true;
      group.add(trunk);

      // Palm fronds
      for (let i = 0; i < 6; i++) {
        const frondGeometry = new THREE.CylinderGeometry(0.02, 0.1, 2, 4);
        const frondMaterial = new THREE.MeshLambertMaterial({ color: 0x228B22 });
        const frond = new THREE.Mesh(frondGeometry, frondMaterial);
        frond.position.y = 4;
        frond.rotation.z = (i * Math.PI) / 3;
        frond.rotation.x = -Math.PI / 6;
        frond.castShadow = true;
        group.add(frond);
      }

      group.position.set(x, 0, z);
      return group;
    };

    // Add palm trees
    scene.add(createPalmTree(-8, 5));
    scene.add(createPalmTree(6, 3));
    scene.add(createPalmTree(-3, 8));

    // Seagulls (simple white shapes)
    const createSeagull = (x: number, y: number, z: number) => {
      const group = new THREE.Group();
      
      const bodyGeometry = new THREE.SphereGeometry(0.1, 6, 4);
      const bodyMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      group.add(body);

      const wingGeometry = new THREE.PlaneGeometry(0.3, 0.1);
      const wingMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
      
      const leftWing = new THREE.Mesh(wingGeometry, wingMaterial);
      leftWing.position.set(-0.15, 0, 0);
      leftWing.rotation.z = Math.PI / 6;
      group.add(leftWing);

      const rightWing = new THREE.Mesh(wingGeometry, wingMaterial);
      rightWing.position.set(0.15, 0, 0);
      rightWing.rotation.z = -Math.PI / 6;
      group.add(rightWing);

      group.position.set(x, y, z);
      return group;
    };

    const seagulls = [
      createSeagull(5, 8, -10),
      createSeagull(-3, 6, -15),
      createSeagull(8, 10, -8)
    ];

    seagulls.forEach(seagull => scene.add(seagull));

    // Clouds
    const createCloud = (x: number, y: number, z: number) => {
      const group = new THREE.Group();
      
      for (let i = 0; i < 5; i++) {
        const cloudGeometry = new THREE.SphereGeometry(0.5 + Math.random() * 0.3, 8, 6);
        const cloudMaterial = new THREE.MeshLambertMaterial({ 
          color: 0xffffff,
          transparent: true,
          opacity: 0.8
        });
        const cloudPart = new THREE.Mesh(cloudGeometry, cloudMaterial);
        cloudPart.position.set(
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 2
        );
        group.add(cloudPart);
      }

      group.position.set(x, y, z);
      return group;
    };

    const clouds = [
      createCloud(-15, 15, -20),
      createCloud(10, 12, -25),
      createCloud(-5, 18, -30)
    ];

    clouds.forEach(cloud => scene.add(cloud));

    // Animation
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);

      const time = Date.now() * 0.0003;

      // Gentle camera movement
      camera.position.x = Math.cos(time) * 2;
      camera.position.y = 3 + Math.sin(time * 2) * 0.5;
      camera.lookAt(0, 0, -10);

      // Animate ocean waves
      ocean.material.opacity = 0.7 + Math.sin(time * 3) * 0.1;

      // Animate seagulls
      seagulls.forEach((seagull, index) => {
        seagull.position.y += Math.sin(time * 2 + index) * 0.01;
        seagull.rotation.y = Math.sin(time + index) * 0.1;
      });

      // Animate clouds
      clouds.forEach((cloud, index) => {
        cloud.position.x += Math.sin(time + index) * 0.002;
      });

      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current || !camera || !renderer) return;
      
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (rendererRef.current && mountRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement);
      }
      rendererRef.current?.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="w-full h-full three-canvas"
      style={{ minHeight: '400px' }}
    />
  );
}
