import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SunriseEffect = () => {
  const gradientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gradientRef.current;
    if (!el) return;

    // Start small and hidden
    gsap.set(el, {
      scale: 0.3,
      opacity: 1,
      transformOrigin: "center center",
    });

    // Scroll animation — exponential growth
    gsap.to(el, {
      scale: 5, // makes it huge
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: "bottom+=1000 top",
        scrub: true,
      },
    });
  }, []);

  return (
    <div
      ref={gradientRef}
      className="fixed inset-0 z-[-1] flex items-center justify-center overflow-hidden"
    >
      {/* The gradient */}
      <div
        className="w-[180vw] h-[180vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #fff6a0 0%, #ffb347 25%, #ff5900 45%, #800000 65%, #000000 90%)",
          filter: "blur(160px)",
        }}
      ></div>
    </div>
  );
};

export default SunriseEffect;
