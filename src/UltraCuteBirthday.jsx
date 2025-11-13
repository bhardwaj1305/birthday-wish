import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function UltraCuteBirthday({ name = "Bangaram", message = "Happy Birthday!" }) {
  const [hearts, setHearts] = useState([]);
  const canvasRef = useRef(null);
  const twRef = useRef(null);
  const introRef = useRef(null);
  const heartIntervalRef = useRef(null);

  useEffect(() => {
    heartIntervalRef.current = setInterval(() => {
      const id = Math.random().toString(36).slice(2);
      setHearts((h) => [...h.slice(-20), { id, left: Math.random() * 100, size: 12 + Math.random() * 30 }]);
    }, 500);
    return () => clearInterval(heartIntervalRef.current);
  }, []);

  useEffect(() => {
    const text = `Happy Birthday ${name}! ✨`;
    const twEl = twRef.current;
    const introEl = introRef.current;
    let i = 0;
    const typer = setInterval(() => {
      if (!twEl) return;
      twEl.textContent = text.slice(0, i++);
      if (i > text.length) {
        clearInterval(typer);
        setTimeout(() => {
          if (introEl && introEl.parentNode) introEl.parentNode.removeChild(introEl);
        }, 800);
      }
    }, 120);
    return () => clearInterval(typer);
  }, [name]);

  useEffect(() => {
    const msgs = ["I love you", "You're my world", "You're my happiness", "Forever with you"];
    let idx = 0;
    const el = document.createElement("div");
    el.style.position = "fixed";
    el.style.bottom = "20px";
    el.style.left = "50%";
    el.style.transform = "translateX(-50%)";
    el.style.padding = "6px 12px";
    el.style.background = "rgba(255,255,255,0.7)";
    el.style.borderRadius = "10px";
    el.style.zIndex = "9999";
    el.style.fontSize = "18px";
    document.body.appendChild(el);
    const rot = setInterval(() => {
      el.textContent = msgs[idx % msgs.length];
      idx++;
    }, 5000);
    return () => clearInterval(rot);
  }, []);

  const handleSendLove = () => {
    const pop = document.createElement("div");
    pop.innerHTML = "💖💗💞 I love u ra Bangaram 💞💗💖";
    pop.style.position = "fixed";
    pop.style.left = "50%";
    pop.style.top = "50%";
    pop.style.transform = "translate(-50%, -50%) scale(0.4)";
    pop.style.fontSize = "22px";
    pop.style.background = "rgba(255,255,255,0.95)";
    pop.style.padding = "10px 14px";
    pop.style.borderRadius = "14px";
    pop.style.zIndex = "9999";
    pop.style.pointerEvents = "none";
    pop.style.transition = "all 350ms ease-out";
    document.body.appendChild(pop);

    requestAnimationFrame(() => {
      pop.style.transform = "translate(-50%, -50%) scale(1)";
    });

    setTimeout(() => {
      pop.style.opacity = "0";
      pop.style.transform = "translate(-50%, -50%) scale(0.3)";
    }, 2000);

    setTimeout(() => pop.remove(), 2400);

    for (let i = 0; i < 20; i++) {
      const h = document.createElement("div");
      h.textContent = "💗";
      h.style.position = "fixed";
      h.style.left = "50%";
      h.style.top = "50%";
      h.style.fontSize = "24px";
      h.style.zIndex = "9999";
      h.style.pointerEvents = "none";
      h.style.transition = "all 900ms ease-out";

      const ang = (Math.PI * 2 * i) / 20;
      const dx = Math.cos(ang) * 120;
      const dy = Math.sin(ang) * 120;

      document.body.appendChild(h);

      requestAnimationFrame(() => {
        h.style.transform = `translate(${dx}px, ${dy}px) scale(1.4)`;
        h.style.opacity = "0";
      });

      setTimeout(() => h.remove(), 900);
    }

    for (let i = 0; i < 10; i++) {
      const b = document.createElement("div");
      b.textContent = "🦋";
      b.style.position = "fixed";
      b.style.left = "50%";
      b.style.top = "50%";
      b.style.fontSize = "28px";
      b.style.zIndex = "9999";
      b.style.pointerEvents = "none";
      b.style.transition = "all 1500ms ease-out";

      const dx = (Math.random() - 0.5) * 300;
      const dy = (Math.random() - 0.5) * 300;

      document.body.appendChild(b);

      requestAnimationFrame(() => {
        b.style.transform = `translate(${dx}px, ${dy}px) scale(1.2)`;
        b.style.opacity = "0";
      });

      setTimeout(() => b.remove(), 1500);
    }
  };

  return (
    <>
      <audio ref={(el) => (window.bgm = el)} src="/jaanu-bgm.mp3" loop muted></audio>

      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[60]" />

      <div ref={introRef} className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-md z-[70] text-white text-3xl font-bold">
        <span ref={twRef} />
      </div>

      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 flex items-center justify-center p-4">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0.4, 1.2, 0.5], y: [0, -80, -150] }}
            transition={{ duration: 6 + Math.random() * 5, repeat: Infinity, delay: Math.random() * 2 }}
            className="absolute rounded-full bg-white/70 blur-xl"
            style={{
              width: 10 + Math.random() * 20,
              height: 10 + Math.random() * 20,
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
            }}
          />
        ))}

        {hearts.map((h) => (
          <motion.span
            key={h.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: [0.4, 1, 0], y: [-120, -200] }}
            transition={{ duration: 4 }}
            className="absolute text-pink-500 drop-shadow-[0_0_8px_rgba(255,100,150,0.8)]"
            style={{ left: h.left + "%", fontSize: h.size }}
          >
            💗
          </motion.span>
        ))}

        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: [-50, -200], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 8 + i, repeat: Infinity, delay: i * 0.4 }}
            className="absolute"
            style={{ left: 5 + i * 15 + "%" }}
          >
            🎈
          </motion.div>
        ))}

        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-lg w-full bg-white/40 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border border-white/60"
        >
          <motion.h1 className="text-4xl font-extrabold text-pink-700 text-center">
            🎉 Happy Birthday {name}! 🎉
          </motion.h1>

          <motion.p className="mt-4 text-center text-lg text-gray-700">{message}</motion.p>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
            className="mt-6 w-full py-3 rounded-full font-bold text-white bg-pink-500 shadow-lg"
            onClick={() => {
              if (window.bgm) {
                window.bgm.muted = false;
                window.bgm.play();
              }
              handleSendLove();
            }}
          >
            Send Love 💞
          </motion.button>
        </motion.div>
      </div>
    </>
  );
}
