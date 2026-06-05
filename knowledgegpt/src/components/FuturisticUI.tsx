"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./futuristic-ui.module.css";
import { api } from "../lib/api";


export default function FuturisticUI() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [TypedAnswer, setTypedAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const resp = await api.get("/health");
        setStatus(resp.data.status || "ok");
      } catch (e: any) {
        setStatus(e.message || "offline");
      }
    };
    checkStatus();


  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resize);

    class Particle {
      x: number=0;
      y: number=0;
      vx: number=0;
      vy: number=0;
      r: number=0;
      h: number=0;
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        const a = Math.random() * Math.PI * 2;
        const s = 0.2 + Math.random() * 0.8;
        this.vx = Math.cos(a) * s;
        this.vy = Math.sin(a) * s;
        this.r = 0.6 + Math.random() * 2.2;
        this.h = Math.random() * 360;
      }
      step() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.fillStyle = `hsla(${this.h} 70% 60% / .85)`;
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const particles: Particle[] = Array.from({ length: 120 }, () => new Particle());

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of particles) {
        p.step();
        p.draw();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = "rgba(140,200,255,0.04)";
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = dx * dx + dy * dy;
          if (d < 16000) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);


  useEffect(()=>{
    if (!answer) return;
    let i=0;
    setTypedAnswer(""); 
    const interval=setInterval(()=>{
        setTypedAnswer((prev)=>prev+answer[i]);
        i++;
        if (i>=answer.length) clearInterval(interval);
    },20)
    return ()=>clearInterval(interval);
  },[answer])
  const askQuestion = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query) return;
    setLoading(true);
    try {
      const resp = await api.post("/ask", { query });
      setAnswer(resp.data.answer || "");
    } catch (err:any) {
      console.error(err);
      setAnswer(err.message);
    }
    setLoading(false);
  };

  return (
    <>

      <div className={styles.status}>Backend: {status}</div>
    <div className={styles.wrapper}>

      <canvas ref={canvasRef} className={styles.canvas} />

      <main className={styles.stage}>
        
          <h1 className={styles.title}>Eternal Insights</h1>
          <p className={styles.subtitle}>Ask anything — the future answers with context.</p>
      </main>

      <form className={styles.prompt} onSubmit={askQuestion}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type your question..."
          className={styles.input}
        />
        <button className={styles.button} type="submit">{loading ? "Thinking..." : "Send"}</button>
      </form>

      {!!answer && (
        <div className={styles.answerBox}>
          <div className={styles.answerInner}>
            <strong>Answer</strong>
            <div>{answer}</div>
            {/* <div>Based on the provided text—which reflects timeless wisdom from the ancient epic, the *Ramayana* (where King Sugriva organizes search parties and outlines the qualities of successful leaders and citizens)—here are the key real-life lessons you can implement in your daily life, career, and relationships: --- ### 1. Treat Everyone with Dignity and Courtesy (Boosts Motivation) * **The Lesson:** The text states that we should treat craftsmen, servants, and all people with respect so that *"their hearts be set on their task"* and work is *"successfully accomplished."* * **Real-Life Application:** * **In the Workplace:** Value every member of your team, from the support staff to top management. People perform at their best when they feel respected, heard, and appreciated. * **In Daily Life:** Treat everyone you interact with (service workers, delivery agents, colleagues) with genuine goodwill and courtesy. ### 2. Practice Emotional Self-Control * **The Lesson:** *"Let no affront be offered to any through greed, anger or lust."* * **Real-Life Application:** * Avoid making decisions or speaking to others when you are angry, greedy, or emotionally compromised. * Cultivate emotional intelligence. Before reacting, take a pause to ensure your actions are guided by reason and respect rather than impulse. ### 3. Embrace Wise Mentorship and Leadership * **The Lesson:** Even if you are *"valorous and well able to ascertain the wisdom of a course,"* there is great duty and benefit in accepting a wise spiritual preceptor or leader. * **Real-Life Application:** * **Stay Humble:** No matter how skilled or smart you are, always remain open to guidance. * Seek out mentors (teachers, experienced colleagues, or spiritual guides) who can offer objective wisdom and keep you grounded. ### 4. Cultivate the "Four Powers" of Success The text highlights four pillars of personal strength that everyone should develop: 1. **Physical Power:** Take care of your body through proper nutrition, rest, and exercise. 2. **Mental Power:** Build mental resilience, focus, and cognitive sharpness through learning and mindfulness. 3. **Power of Resource (Resourcefulness):** Learn to make the most of what you have. Be creative in solving problems with the tools at hand. 4. **Power of Making Friends:** Build a strong support network. Cultivate genuine, supportive, and healthy social relationships. ### 5. Live by the "Fourteen Qualities" (Integrity & Adaptability) To navigate life successfully, cultivate these core traits mentioned in the text: * **Knowledge of Time and Place (Situational Awareness):** Understand *when* to speak, *where* to act, and how to adapt to your current environment. * **Endurance (Resilience):** Build the grit to withstand difficult times without giving up. * **Honouring Obligations:** Keep your word. Trust is the foundation of all successful personal and professional relationships. * **Empirical Knowledge & Skill:** Never stop learning. Continually upgrade your practical skills and keep your knowledge grounded in facts. --- ### Summary for Daily Action: To succeed in any endeavor, **treat people well**, **control your impulses**, **remain teachable**, **build your resources and relationships**, and **keep your promises**. </div>*/}

          </div>
        </div>
      )}

    </div>
    </>
  );
}
