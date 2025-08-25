import { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function MountainScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xB8B8FF, 30, 100);
    scene.background = new THREE.Color(0xB8B8FF);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 5, 10);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(30, 30, 20);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // Ground/Valley
    const groundGeometry = new THREE.PlaneGeometry(200, 200);
    const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x4a5d23 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Create mountain
    const createMountain = (x: number, z: number, height: number, color: number) => {
      const mountainGeometry = new THREE.ConeGeometry(3, height, 8);
      const mountainMaterial = new THREE.MeshLambertMaterial({ color });
      const mountain = new THREE.Mesh(mountainGeometry, mountainMaterial);
      mountain.position.set(x, height / 2, z);
      mountain.castShadow = true;
      return mountain;
    };

    // Add multiple mountains
    scene.add(createMountain(-15, -20, 12, 0x696969)); // Dark gray
    scene.add(createMountain(-5, -25, 15, 0x708090)); // Slate gray
    scene.add(createMountain(10, -30, 18, 0x778899)); // Light slate gray
    scene.add(createMountain(25, -15, 10, 0x696969));
    scene.add(createMountain(-25, -10, 8, 0x708090));

    // Snow caps on taller mountains
    const createSnowCap = (x: number, z: number, height: number) => {
      const snowGeometry = new THREE.ConeGeometry(1.5, height * 0.3, 8);
      const snowMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const snow = new THREE.Mesh(snowGeometry, snowMaterial);
      snow.position.set(x, height - height * 0.15, z);
      return snow;
    };

    scene.add(createSnowCap(-5, -25, 15));
    scene.add(createSnowCap(10, -30, 18));

    // Alpine trees
    const createAlpineTree = (x: number, z: number) => {
      const group = new THREE.Group();

      // Trunk
      const trunkGeometry = new THREE.CylinderGeometry(0.05, 0.1, 1.5, 6);
      const trunkMaterial = new THREE.MeshLambertMaterial({ color: 0x4a4a4a });
      const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
      trunk.position.y = 0.75;
      trunk.castShadow = true;
      group.add(trunk);

      // Pine needles (cone shaped)
      const needlesGeometry = new THREE.ConeGeometry(0.5, 2, 8);
      const needlesMaterial = new THREE.MeshLambertMaterial({ color: 0x0f3d0f });
      const needles = new THREE.Mesh(needlesGeometry, needlesMaterial);
      needles.position.y = 2;
      needles.castShadow = true;
      group.add(needles);

      group.position.set(x, 0, z);
      return group;
    };

    // Add alpine trees
    const treePositions = [
      [-3, 2], [5, 1], [-7, 4], [2, 6], [-1, -2], [8, -1]
    ];

    treePositions.forEach(([x, z]) => {
      scene.add(createAlpineTree(x, z));
    });

    // Mountain lake
    const lakeGeometry = new THREE.CircleGeometry(4, 16);
    const lakeMaterial = new THREE.MeshLambertMaterial({ 
      color: 0x1e90ff,
      transparent: true,
      opacity: 0.7
    });
    const lake = new THREE.Mesh(lakeGeometry, lakeMaterial);
    lake.rotation.x = -Math.PI / 2;
    lake.position.set(0, 0.01, 3);
    scene.add(lake);

    // Eagles/birds in the distance
    const createEagle = (x: number, y: number, z: number) => {
      const group = new THREE.Group();
      
      const bodyGeometry = new THREE.SphereGeometry(0.05, 6, 4);
      const bodyMaterial = new THREE.MeshLambertMaterial({ color: 0x654321 });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      group.add(body);

      const wingGeometry = new THREE.PlaneGeometry(0.2, 0.08);
      const wingMaterial = new THREE.MeshLambertMaterial({ color: 0x654321 });
      
      const leftWing = new THREE.Mesh(wingGeometry, wingMaterial);
      leftWing.position.set(-0.1, 0, 0);
      group.add(leftWing);

      const rightWing = new THREE.Mesh(wingGeometry, wingMaterial);
      rightWing.position.set(0.1, 0, 0);
      group.add(rightWing);

      group.position.set(x, y, z);
      return group;
    };

    const eagles = [
      createEagle(-10, 12, -15),
      createEagle(15, 15, -20)
    ];

    eagles.forEach(eagle => scene.add(eagle));

    // Mist/fog particles
    const mistGeometry = new THREE.BufferGeometry();
    const mistCount = 50;
    const mistPositions = new Float32Array(mistCount * 3);

    for (let i = 0; i < mistCount * 3; i += 3) {
      mistPositions[i] = (Math.random() - 0.5) * 80; // x
      mistPositions[i + 1] = Math.random() * 10 + 2; // y
      mistPositions[i + 2] = (Math.random() - 0.5) * 80; // z
    }

    mistGeometry.setAttribute('position', new THREE.BufferAttribute(mistPositions, 3));
    const mistMaterial = new THREE.PointsMaterial({ 
      color: 0xffffff, 
      size: 0.3,
      transparent: true,
      opacity: 0.3
    });
    const mist = new THREE.Points(mistGeometry, mistMaterial);
    scene.add(mist);

    // Animation
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);

      const time = Date.now() * 0.0002;

      // Slow camera rotation around the scene
      camera.position.x = Math.cos(time) * 12;
      camera.position.z = Math.sin(time) * 12;
      camera.lookAt(0, 2, 0);

      // Animate lake reflection
      lake.material.opacity = 0.6 + Math.sin(time * 5) * 0.1;

      // Animate eagles
      eagles.forEach((eagle, index) => {
        eagle.position.y += Math.sin(time * 3 + index * 2) * 0.01;
        eagle.rotation.y = Math.sin(time * 2 + index) * 0.1;
      });

      // Animate mist
      mist.rotation.y += 0.0005;
      
      const positions = mist.geometry.attributes.position.array as Float32Array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] += Math.sin(time + i) * 0.001;
      }
      mist.geometry.attributes.position.needsUpdate = true;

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
