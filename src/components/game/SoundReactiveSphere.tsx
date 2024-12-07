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
    return sin(p.x * 3.0 + time * 1.5) * 
           cos(p.y * 2.5 + time * 1.2) * 
           sin(p.z * 2.8 + time * 1.3);
  }
  
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    
    float displacement = flameWave(position) * (0.1 + audioLevel * 0.1);
    vec3 newPosition = position + normal * displacement;
    
    float rise = sin(position.y * 4.0 + time * 1.5) * 0.05;
    newPosition.x += rise * (1.0 + audioLevel * 0.5);
    newPosition.z += rise * (1.0 + audioLevel * 0.5);
    newPosition.y += abs(sin(time + position.x)) * 0.02 * audioLevel;
    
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
    return sin(p.x * 12.0 + time * 1.2) * 
           sin(p.y * 10.0 + time * 0.8) * 
           sin(p.z * 8.0 + time * 1.0);
  }
  
  void main() {
    vec3 color1 = vec3(0.961, 0.686, 0.098);  // #f5af19 (orange-yellow)
    vec3 color2 = vec3(0.945, 0.153, 0.067);  // #f12711 (red)
    
    float flame = noise(vPosition * (1.5 + audioLevel * 0.5) + time * 0.5);
    
    float gradient = (vNormal.y * 0.5 + 0.5) + 
                    flame * (0.2 + audioLevel * 0.2) +
                    (vPosition.x * 0.2);
    
    gradient += sin(vPosition.y * 12.0 + time * 1.5) * 0.08;
    
    gradient = smoothstep(0.0, 1.0, gradient);
    
    vec3 baseColor = mix(color2, color1, gradient);
    
    float highlight = pow(noise(vPosition * 10.0 + time), 3.0) * 
                     (0.2 + audioLevel * 0.4);
    baseColor += vec3(1.0, 0.7, 0.3) * highlight;
    
    float glow = isPlaying ? 
      (1.0 + audioLevel * 0.4) * (0.85 + sin(time * 1.5) * 0.15) : 
      0.85;
    
    float heatDistortion = audioLevel * 0.1;
    baseColor += vec3(0.2, 0.1, 0.0) * heatDistortion;
    
    float brightness = smoothstep(0.7, 1.0, gradient) * 0.2;
    baseColor += vec3(1.0, 0.8, 0.5) * brightness;
    
    baseColor *= 1.0 + noise(vPosition * 4.0) * 0.08;
    
    gl_FragColor = vec4(baseColor * glow, 0.95);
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
        materialRef.current.uniforms.time.value = performance.now() * 0.0008; 
        materialRef.current.uniforms.isPlaying.value = isPlaying;
        materialRef.current.uniforms.audioLevel.value = audioData.average;

        const rotationSpeed = 0.0008 + (audioData.average * 0.001);
        sphereRef.current.rotation.x += rotationSpeed;
        sphereRef.current.rotation.y += rotationSpeed * 1.2;

        const baseScale = 1 + (isPlaying ? Math.sin(Date.now() * 0.001) * 0.08 : 0);
        const audioScale = 1 + (audioData.average * 0.1);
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
