import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SuperpowerScrollReveal() {
  const gradientRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = gradientRef.current;
    if (!el) return;

    const exponential = (x: number) => Math.pow(2, 4 * (x - 1)); // smoother exponential curve
    const obj = { progress: 0 };

    gsap.to(obj, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "#scroll-container",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      onUpdate: () => {
        const exp = exponential(obj.progress);

        const scaleY = 1 + exp * 4.5; // how much it grows vertically
        const scaleX = 1 + exp * 2;   // how much it widens
        const opacity = Math.min(1, exp * 1.2); // brightness buildup

        el.style.transform = `translate(-50%, 0) scale(${scaleX}, ${scaleY})`;
        el.style.opacity = `${opacity}`;
      },
    });
  }, []);

  return (
    <div id="scroll-container" className="relative w-full h-[200vh] overflow-hidden bg-white">
      {/* === WHITE LANDING SECTION === */}
      <section className="relative z-20 flex items-center justify-center h-screen text-4xl font-semibold text-black">
        Becoming a healthier dad for my kids — priceless.
      </section>

      {/* === GRADIENT OVERLAY === */}
      <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden">
        <div
          ref={gradientRef}
          className="absolute bottom-0 left-1/2 w-[200vw] h-[200vh] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center bottom, #fff9d1 0%, #ffd84d 10%, #ff8c00 25%, #ff3000 45%, #000000 75%)",
            transform: "translate(-50%, 0) scale(0.8, 0.8)",
            transformOrigin: "bottom center",
            filter: "blur(140px)",
            opacity: 0,
            transition: "opacity 0.3s ease-out, transform 0.3s ease-out",
          }}
        />
      </div>

      {/* === BLACK SECTION === */}
      <section className="relative z-20 flex items-center justify-center h-screen bg-black text-white text-3xl">
        Welcome to Superpower Mode 🚀
      </section>
    </div>
  );
}
