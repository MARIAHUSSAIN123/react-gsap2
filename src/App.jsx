import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./App.css"

const BouncingBall = () => {
  const ballRef = useRef();

  useGSAP(() => {
    // Ball ko upar se niche girana
    gsap.from(ballRef.current, {
      y: -500,            // 400px upar se giregi
      duration: 2,        // 2 seconds animation
      ease: "bounce.out", // Magic ease!
      delay: 0.5,
             // Page load hone ke thori der baad
    });

    // Ek extra animation: Ball ka rang badalna jab wo gire
    gsap.to(ballRef.current, {
      backgroundColor: "#ef4444", // Red ho jaye girte hi
      duration: 1,
      delay: 1
    });
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-[#BB8ED0]">
      {/* Ground line banane ke liye wrapper */}
      <div className="border-b-4 border-white w-full max-w-md flex justify-center pb-0">
        <div 
          ref={ballRef} 
          className="w-20 h-20 bg-yellow-800 rounded-full shadow-lg shadow-yellow-500/50"
        ></div>
      </div>
    </div>
  );
};

export default BouncingBall;