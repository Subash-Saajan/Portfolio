import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollGradient() {
  const gradientRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = gradientRef.current;
    if (!el) return;

    gsap.to(el, {
      "--gradient-size": "250%",
      "--black-opacity": 1,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom+=2000 top",
        scrub: true,
      },
    });
  }, []);

  return (
    <div
      ref={gradientRef}
      className="fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(circle at 50% 100%, rgba(255,140,0,1) 0%, rgba(255,0,0,1) 25%, rgba(0,0,0,var(--black-opacity)) var(--gradient-size))",
        ["--gradient-size" as any]: "40%",
        ["--black-opacity" as any]: "0.2",
        filter: "blur(80px)", // smoother, softer edges
        transition: "background 0.3s ease-out",
      }}
    />
  );
}
