import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SunriseEffect = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    // Shader material
    const uniforms = {
      uRadius: { value: 0.2 },
      uAspect: { value: window.innerWidth / window.innerHeight },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      fragmentShader: `
        precision highp float;
        uniform float uRadius;
        uniform float uAspect;

        void main() {
          vec2 uv = gl_FragCoord.xy / vec2(${window.innerWidth.toFixed(1)}, ${window.innerHeight.toFixed(1)});
          uv = (uv - 0.5) * vec2(uAspect, 1.0);
          float r = length(uv);

          // Exponential falloff for glow
          float intensity = exp(-10.0 * pow(r / uRadius, 2.0));

          // Fire-like gradient
          vec3 color = mix(vec3(0.0), vec3(1.0, 0.3, 0.0), smoothstep(0.0, 1.0, intensity));
          color = mix(color, vec3(1.0, 1.0, 0.0), pow(intensity, 1.5));

          // Fade to black outside radius
          color *= intensity;

          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const animate = () => {
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // Scroll animation (exponential growth)
    gsap.to(uniforms.uRadius, {
      value: 2.5,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: mountRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uAspect.value = window.innerWidth / window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 z-0"></div>;
};

export default SunriseEffect;
