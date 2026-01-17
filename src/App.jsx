import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import DotGrid from './components/DotGrid';
import Navbar from './components/Navbar';
import './App.css';

import aboutImg from "./assets/images/board.jpeg";

function App() {
  const [curSlide, setCurSlide] = useState(0);
  const slides = [
    { text: "Computing is too important to be left to men.", author: "Karen Spärck Jones" },
    { text: "The most damaging phrase in the language is, 'It's always been done that way.'", author: "Grace Hopper" },
    { text: "I am not afraid of storms, for I am learning how to sail my ship.", author: "Louisa May Alcott" },
    { text: "There is no limit to what we, as women, can accomplish.", author: "Michelle Obama" },
    { text: "A gender-equal society would be one where the word ‘gender’ does not exist: where everyone can be themselves.", author: "Gloria Steinem" },
    { text: "You can’t be what you can’t see.", author: "Marian Wright Edelman" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "Women belong in all places where decisions are being made.", author: "Ruth Bader Ginsburg" },
    { text: "If you want to set a new standard, sometimes you have to ignore the old one.", author: "Radia Perlman" },
    { text: "We need women to bring their full selves to technology.", author: "Sheryl Sandberg" },
    { text: "Diversity is not a nice-to-have, it’s a must-have for innovation.", author: "Ginni Rometty" },
    { text: "Technology is best when it brings people together — and women make that possible.", author: "Reshma Saujani" }
  ];

  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const BLUE = "#3b82f6";
    const NODE_COUNT = 750; 
    let nodes = [], forming = false, settled = false, connectDist = 110;
    let rafId;

    class Node {
      constructor(x, y) {
        this.x = x; this.y = y;
        this.vx = (Math.random() - 0.5) * 4;
        this.vy = (Math.random() - 0.5) * 4;
        this.tx = null; this.ty = null;
        this.phase = Math.random() * Math.PI * 2;
      }
      update() {
        if (forming && this.tx !== null) {
          this.x += (this.tx - this.x) * 0.15;
          this.y += (this.ty - this.y) * 0.15;
          if (settled) {
            this.x += Math.sin(Date.now() * 0.002 + this.phase) * 0.12;
            this.y += Math.cos(Date.now() * 0.002 + this.phase) * 0.12;
          }
        } else {
          this.x += this.vx; this.y += this.vy;
          if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
          if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
      }
      draw() {
        ctx.beginPath(); ctx.arc(this.x, this.y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = BLUE; ctx.fill();
      }
    }

    const getTextTargets = (text) => {
      const off = document.createElement("canvas");
      const octx = off.getContext("2d");
      off.width = canvas.width; off.height = canvas.height;
      const fontSize = Math.min(canvas.width * 0.22, 180);
      octx.font = `700 ${fontSize}px Poppins`;
      octx.textAlign = "center"; octx.textBaseline = "middle";
      octx.strokeStyle = "white"; octx.lineWidth = 3;
      octx.strokeText(text, off.width / 2, off.height / 2 - 50);
      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const points = [];
      const step = canvas.width < 600 ? 4 : 3; 
      for (let py = 0; py < off.height; py += step) {
        for (let px = 0; px < off.width; px += step) {
          if (data[(py * off.width + px) * 4 + 3] > 100) points.push({ x: px, y: py });
        }
      }
      return points;
    };

    const formText = () => {
      const targets = getTextTargets("ACM-W");
      if (targets.length === 0) return;
      nodes.forEach((n, i) => {
        const p = targets[Math.floor((i / nodes.length) * targets.length)];
        n.tx = p.x; n.ty = p.y;
      });
      forming = true;
      setTimeout(() => { connectDist = 45; settled = true; }, 500);
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = 600;
      if (forming) formText(); 
    };

    const animateHero = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dSq = dx * dx + dy * dy;
          if (dSq < connectDist * connectDist) {
            const opacity = 1 - (Math.sqrt(dSq) / connectDist);
            ctx.strokeStyle = `rgba(59, 130, 246, ${opacity * 0.5})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
          }
        }
      }
      nodes.forEach(n => { n.update(); n.draw(); });
      rafId = requestAnimationFrame(animateHero);
    };

    resize();
    nodes = Array.from({length: NODE_COUNT}, () => new Node(Math.random()*canvas.width, Math.random()*canvas.height));
    animateHero();
    const timeoutId = setTimeout(formText, 800);
    window.addEventListener("resize", resize);
    return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(rafId); clearTimeout(timeoutId); };
  }, []);

  return (
    <>
      <div className="dotgrid-background">
        <DotGrid 
          dotSize={4} gap={25} baseColor="#271e37" 
          activeColor="#1C90CE" proximity={120} returnDuration={1.5}
        />
      </div>

      <div className="app-root">
        <Navbar />

        <section className="hero-section section-container" id="home">
          <div className="hero-canvas-container">
            <canvas id="heroCanvas" ref={canvasRef}></canvas>
          </div>
          <div className="hero-text">
            <h1>ACM-W Manipal Chapter</h1>
            <h2>Empowering Women in Computing</h2>
          </div>
        </section>

        <section className="section-container" id="team">
          <h2 className="section-title">About Us</h2>
          <div className="about-card glass-container-deep">
            <div className="about-img-box">
              <img src={aboutImg} alt="About" className="centered-pic" />
            </div>
            <div className="about-text-content">
              <p>ACM-W supports, celebrates and advocates internationally for the full engagement of women in all aspects of computer science. The Manipal chapter of ACM-W wishes to carry forward the vision of ACM-W in establishing a society that not only motivates young girls to become zealous programmers but also provides them with adequate resources and the right mentorship at every step in their path.</p>
            </div>
          </div>
        </section>

        <section className="section-container" id="event">
          <h2 className="section-title">Domains</h2>
          <div className="domains-grid">
            <DomainCard title="Web Dev" backTitle="Web Development" img="https://i.pinimg.com/originals/ba/0e/b8/ba0eb82dbe74fb21925083c2ea7475b4.jpg" desc="Building responsive, scalable, and interactive web applications using modern frameworks." />
            <DomainCard title="DSA" backTitle="Data Structures & Algorithms" img="https://thumbs.dreamstime.com/b/developer-working-source-codes-computer-office-displaying-program-code-python-programming-243004463.jpg" desc="Mastering data structures and algorithmic efficiency to solve complex computational problems." />
            <DomainCard title="Research" backTitle="Research" img="https://img.freepik.com/premium-photo/focus-closeup-report-papers-harmony-workplace-with-blur-businesspeople_31965-86462.jpg" desc="Exploring cutting edge technologies and publishing impactful findings in the field of Computer Science." />
            <DomainCard title="SMGD" backTitle="Social Media & Graphic Design" img="https://b2400644.smushcdn.com/2400644/wp-content/uploads/2024/06/windows-eGNLSgazDVU-unsplash-2048x1365.jpg?lossy=1&strip=1&webp=1" desc="Crafting visual identities and digital content through graphic design and social strategy." isSpecial={true} />
            <DomainCard title="AI / ML" backTitle="Artificial Intelligence & Machine Learning" img="https://nietm.in/wp-content/uploads/2022/12/AI2.jpg" desc="Creating intelligent systems that learn from data to make predictions and automate tasks." />
          </div>
        </section>
        
        <section className="section-container" id="gallery">
          <h2 className="section-title">Thoughts</h2>
          <div className="slider-box glass-container-deep">
            <button className="slider-btn" onClick={() => setCurSlide((curSlide - 1 + slides.length) % slides.length)}>❮</button>
            <div className="slides-display">
                <p className="quote">"{slides[curSlide].text}"</p>
                <p className="author">— {slides[curSlide].author}</p>
            </div>
            <button className="slider-btn" onClick={() => setCurSlide((curSlide + 1) % slides.length)}>❯</button>
          </div>
        </section>

        <section id="contact" style={{height: '100px'}}></section>
      </div>
    </>
  );
}

const DomainCard = ({ title, backTitle, img, desc, isSpecial }) => (
  <div className="domain-card">
    <div className="card-front">
      <div className={`domain-label ${isSpecial ? 'blue-heading' : ''}`}>{title}</div>
      <div className="img-wrapper">
        <img src={img} alt={title} />
      </div>
    </div>
    <div className="card-back">
      <h4 className={isSpecial ? 'blue-heading' : ''}>{backTitle || title}</h4> 
      <p>{desc}</p>
    </div>
  </div>
);

export default App;