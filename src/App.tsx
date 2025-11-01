import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./App.css";
import Navbar from "./Components/Navbar";


function App() {
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const Landing_BG = useRef<HTMLDivElement | null>(null);
  const portFolioRef = useRef<HTMLHeadingElement | null>(null);
  const roleRef = useRef<HTMLSpanElement | null>(null);
  const Intro = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!nameRef.current || !Landing_BG.current || !portFolioRef.current) return;

    // --- INTRO ANIMATIONS ---
    gsap.set(nameRef.current, {
      y: 200,
      scale: 5,
      opacity: 0,
      position: "absolute",
      bottom: "10%",
      left: "25%",
    });

    gsap.to(nameRef.current, {
      duration: 1.2,
      y: 0,
      opacity: 1,
      ease: "back.out(1.7)",
    });

    gsap.to(nameRef.current, {
      duration: 1,
      left: "0%",
      bottom: "8%",
      delay: 1.2,
      scale: 1,
      color: "#000000",
      ease: "power2.inOut",
    });

    gsap.to(Landing_BG.current, {
      duration: 2,
      delay: 1.2,
      backgroundColor: "#FFFFFF",
      ease: "power2.inOut",
    });

    gsap.set(portFolioRef.current, {
      opacity: 0,
      position: "absolute",
      top: "20%",
      left: "0%",
    });

    gsap.to(portFolioRef.current, {
      opacity: 1,
      top: "10%",
      left: "0%",
      duration: 1,
      delay: 2.4,
      ease: "power2.out",
    });

    // --- BLINKING CURSOR ---
    gsap.to("#cursor", {
      opacity: 0,
      repeat: -1,
      yoyo: true,
      duration: 0.4,
      delay: 2.4,
      ease: "power1.inOut",
    });

    gsap.set(Intro.current, { opacity: 0 });
    gsap.to(Intro.current, {
      opacity: 1,
      duration: 1,
      delay: 3.6,
      ease: "power2.out",
    });

    // --- REALISTIC TYPING ANIMATION ---
    const roles = [
      "Android Developer",
      "Full-Stack Developer",
      "Certified AWS Solution Architect",
      "Tech Enthusiast",
      "Lifelong Learner",
    ];

    const typingSpeed = 0.06; // seconds per character
    const pauseTime = 1.2; // pause after full word

    const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

    const typeText = async (text: string) => {
      if (!roleRef.current) return;
      for (let i = 0; i <= text.length; i++) {
        roleRef.current.textContent = text.substring(0, i);
        await sleep(typingSpeed * 1000);
      }
    };

    const deleteText = async (text: string) => {
      if (!roleRef.current) return;
      for (let i = text.length; i >= 0; i--) {
        roleRef.current.textContent = text.substring(0, i);
        await sleep((typingSpeed * 1000) / 2);
      }
    };

    const loopRoles = async () => {
      await sleep(4600); // wait for intro animation to complete
      while (true) {
        for (const role of roles) {
          await typeText(role);
          await sleep(pauseTime * 1000);
          await deleteText(role);
        }
      }
    };

    loopRoles();
  }, []);

  return (
    <>
      <div
        ref={Landing_BG}
        className="bg-black w-screen h-screen relative overflow-hidden"
      >
        {/* Name */}
        <h1
          ref={nameRef}
          className="text-3xl font-semibold tracking-tighter text-white ml-24"
        >
          Subash Saajan.
        </h1>

        {/* Portfolio */}
        <h1
          ref={portFolioRef}
          className="text-8xl font-semibold tracking-tighter ml-24"
        >
          Portfolio<span id="cursor">_</span>
        </h1>

        {/* Intro */}
        <div
          ref={Intro}
          className="absolute inset-0 flex flex-col items-center justify-center text-left"
        >
          <h2 className="text-4xl text-black font-medium mb-1">Hello 👋</h2>
          <h1 className="text-5xl text-black font-semibold mb-2">
            I’m Subash, a
          </h1>
          <div className="h-[60px] flex items-center">
            <h2 className="text-4xl text-black font-semibold">
              <span ref={roleRef} className="text-orange-400"></span>
            </h2>
          </div>
        </div>

        <Navbar />

        
      </div>
    </>
  );
}

export default App;

