import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useAudioAnalyzer } from '../../hooks/useAudioAnalyzer';

interface SoundReactiveSphereProps {
  isPlaying: boolean;
  size?: number;
  audioElement?: HTMLAudioElement | null;
}

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  
  uniform float audioLevel;
  uniform float time;
  
  float flameWave(vec3 p) {
    return sin(p.x * 2.0 + time * 0.8) * 
           cos(p.y * 2.0 + time * 0.6) * 
           sin(p.z * 2.0 + time * 0.7);
  }
  
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    
    // Minimal displacement
    float displacement = flameWave(position) * (0.02 + audioLevel * 0.03);
    vec3 newPosition = position + normal * displacement;
    
    // Very subtle rise effect
    float rise = sin(position.y * 2.0 + time * 0.8) * 0.01;
    newPosition.x += rise * (1.0 + audioLevel * 0.2);
    newPosition.z += rise * (1.0 + audioLevel * 0.2);
    
    vPosition = newPosition;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  
  uniform float time;
  uniform float audioLevel;
  uniform bool isPlaying;
  
  float noise(vec3 p) {
    return sin(p.x * 8.0 + time * 0.8) * 
           sin(p.y * 8.0 + time * 0.6) * 
           sin(p.z * 8.0 + time * 0.7);
  }
  
  void main() {
    vec3 color1 = vec3(0.961, 0.686, 0.098);  // #f5af19 (orange-yellow)
    vec3 color2 = vec3(0.945, 0.153, 0.067);  // #f12711 (red)
    
    // Reduced noise influence
    float flame = noise(vPosition * (1.0 + audioLevel * 0.3) + time * 0.3);
    
    // Simpler gradient with less variation
    float gradient = (vNormal.y * 0.5 + 0.5) + 
                    flame * (0.1 + audioLevel * 0.1) +
                    (vPosition.x * 0.1);
    
    // Minimal turbulence
    gradient += sin(vPosition.y * 8.0 + time * 0.8) * 0.05;
    
    gradient = smoothstep(0.0, 1.0, gradient);
    
    vec3 baseColor = mix(color2, color1, gradient);
    
    // Subtle highlights
    float highlight = pow(noise(vPosition * 6.0 + time), 3.0) * 
                     (0.1 + audioLevel * 0.2);
    baseColor += vec3(1.0, 0.7, 0.3) * highlight;
    
    // Stable glow effect
    float glow = isPlaying ? 
      (1.0 + audioLevel * 0.2) * (0.9 + sin(time * 0.8) * 0.1) : 
      0.9;
    
    // Minimal heat distortion
    float heatDistortion = audioLevel * 0.05;
    baseColor += vec3(0.2, 0.1, 0.0) * heatDistortion;
    
    // Subtle brightness variation
    float brightness = smoothstep(0.7, 1.0, gradient) * 0.15;
    baseColor += vec3(1.0, 0.8, 0.5) * brightness;
    
    baseColor *= 1.0 + noise(vPosition * 3.0) * 0.05;
    
    gl_FragColor = vec4(baseColor * glow, 0.97);
  }
`;

export const SoundReactiveSphere = ({ isPlaying, size = 240, audioElement }: SoundReactiveSphereProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sphereRef = useRef<THREE.Mesh | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  
  const audioData = useAudioAnalyzer(audioElement);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.z = 2.2;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(size, size);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const geometry = new THREE.SphereGeometry(1, 128, 128); 
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      uniforms: {
        time: { value: 0 },
        isPlaying: { value: isPlaying },
        audioLevel: { value: 0 }
      }
    });
    materialRef.current = material;

    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);
    sphereRef.current = sphere;

    const ambientLight = new THREE.AmbientLight(0xfff4e6, 0.6);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xf12711, 2);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xf5af19, 2);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    let frame: number;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      
      if (sphereRef.current && materialRef.current) {
        materialRef.current.uniforms.time.value = performance.now() * 0.0004; // Much slower movement
        materialRef.current.uniforms.isPlaying.value = isPlaying;
        materialRef.current.uniforms.audioLevel.value = audioData.average;

        // Minimal rotation
        const rotationSpeed = 0.0003 + (audioData.average * 0.0005);
        sphereRef.current.rotation.x += rotationSpeed;
        sphereRef.current.rotation.y += rotationSpeed;

        // Very subtle scale changes
        const baseScale = 1 + (isPlaying ? Math.sin(Date.now() * 0.0008) * 0.03 : 0);
        const audioScale = 1 + (audioData.average * 0.05);
        const finalScale = baseScale * audioScale;
        sphereRef.current.scale.set(finalScale, finalScale, finalScale);
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [size]);

  return (
    <div 
      ref={containerRef} 
      style={{ 
        width: size, 
        height: size,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }} 
    />
  );
};
