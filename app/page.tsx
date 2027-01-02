"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Menu, X, Cross, Heart, MapPin } from "lucide-react";

const links = [
  { href: "#paróquia", label: "A paróquia" },
  { href: "#comunidade", label: "Nossa comunidade" },
  { href: "#acessar", label: "Área interna" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let active = false;

    const animate = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      root.style.setProperty("--pointer-x", currentX.toFixed(2) + "px");
      root.style.setProperty("--pointer-y", currentY.toFixed(2) + "px");
      if (active || Math.abs(currentX - targetX) > 0.1 || Math.abs(currentY - targetY) > 0.1) {
        frame = window.requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    };

    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 14;
      active = true;
      if (!frame) frame = window.requestAnimationFrame(animate);
    };
    const onLeave = () => {
      active = false;
      targetX = 0;
      targetY = 0;
      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <main id="inicio">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Paróquia Nossa Senhora da Saúde, início">
          <span className="brand-mark"><Cross size={20} strokeWidth={1.8} /></span>
          <span className="brand-name"><span>PARÓQUIA</span><strong>Nossa Senhora da Saúde</strong></span>
        </a>
        <nav className={"desktop-nav " + (menuOpen ? "nav-open" : "")} aria-label="Navegação principal">
          {links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
          <a className="nav-access" href="/entrar" onClick={() => setMenuOpen(false)}>Acessar <ArrowRight size={15} /></a>
        </nav>
        <button className="mobile-menu" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <section className="hero hero-cinematic" aria-labelledby="hero-title" ref={heroRef}>
        <div className="hero-photo-wrap" aria-hidden="true">
          <div className="hero-photo-layer" />
          <div className="hero-photo-bluewash" />
        </div>
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-atmosphere" aria-hidden="true">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-light" />
          <div className="hero-monogram"><Cross size={112} strokeWidth={0.55} /></div>
          <div className="hero-vertical-label">FÉ · COMUNIDADE · SERVIÇO</div>
        </div>
        <div className="hero-content hero-editorial-content">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> JAPARATUBA · SERGIPE</div>
          <p className="hero-overline">PARÓQUIA NOSSA SENHORA DA SAÚDE</p>
          <h1 id="hero-title">SAÚDE<span className="hero-title-period">.</span></h1>
          <div className="hero-glass-panel">
            <p>Uma comunidade de fé, história e acolhimento. Um lugar onde a devoção se transforma em encontro e caminhada.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#paróquia">Conheça nossa história <ArrowDown size={16} /></a>
              <a className="hero-secondary-link" href="#comunidade">Conheça a paróquia <ArrowRight size={15} /></a>
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <span className="hero-location"><MapPin size={14} /> SERGIPE · BRASIL</span>
          <a href="#paróquia" className="scroll-cue"><span>ROLE PARA CONHECER</span><span className="scroll-line" /></a>
          <span className="hero-index">01 <i /> 04</span>
        </div>
      </section>

      <section className="welcome-section" id="paróquia">
        <div className="welcome-art" data-reveal>
          <div className="art-frame"><div className="art-glow" /><div className="art-cross"><Cross size={76} strokeWidth={0.75} /></div><span className="art-caption">NOSSA SENHORA DA SAÚDE</span><span className="art-number">01</span></div>
          <div className="art-side-note">UMA HISTÓRIA DE FÉ QUE CONTINUA A SER ESCRITA</div>
        </div>
        <div className="welcome-copy" data-reveal>
          <div className="eyebrow eyebrow-blue"><span className="eyebrow-line" /> QUEM SOMOS</div>
          <h2>Uma comunidade<br />que acolhe e <span>caminha junto.</span></h2>
          <p>A paróquia é feita de pessoas, histórias e encontros. É na celebração, na oração e no serviço ao próximo que nossa comunidade fortalece sua caminhada de fé.</p>
          <a className="underlined-link" href="#comunidade">Conheça nossa história <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="community-section" id="comunidade">
        <div className="community-heading" data-reveal>
          <div><div className="eyebrow"><span className="eyebrow-line" /> VIDA EM COMUNIDADE</div><h2>A fé acontece<br />também <span>no encontro.</span></h2></div>
          <p>Uma comunidade viva é construída por muitas mãos. Conheça os espaços, serviços e pessoas que fazem parte dessa caminhada.</p>
        </div>
        <div className="community-strip" data-reveal>
          <div className="strip-item"><span className="strip-icon"><Heart size={22} /></span><div><strong>Pastorais e movimentos</strong><span>Serviço, missão e participação.</span></div><ArrowRight size={18} /></div>
          <div className="strip-item"><span className="strip-icon"><Cross size={22} /></span><div><strong>Fé e celebrações</strong><span>A vida litúrgica da comunidade.</span></div><ArrowRight size={18} /></div>
          <div className="strip-item"><span className="strip-icon"><MapPin size={22} /></span><div><strong>Comunidades</strong><span>Presença e proximidade.</span></div><ArrowRight size={18} /></div>
        </div>
      </section>

      <section className="access-section" id="acessar">
        <div className="access-copy" data-reveal>
          <div className="eyebrow"><span className="eyebrow-line" /> ESPAÇO DA COMUNIDADE</div>
          <h2>Quem faz parte<br />da missão tem<br /><span>um lugar aqui.</span></h2>
          <p>Um ambiente reservado para integrantes das pastorais, movimentos e equipes da paróquia.</p>
        </div>
        <a className="access-panel" href="/entrar" data-reveal>
          <span className="access-panel-top">AMBIENTE INTERNO <span>ACESSO RESTRITO</span></span>
          <span className="access-panel-title">Acessar<br />a comunidade</span>
          <span className="access-panel-bottom">Entrar no ambiente <span className="access-circle"><ArrowRight size={20} /></span></span>
        </a>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#inicio"><span className="brand-mark"><Cross size={19} strokeWidth={1.8} /></span><span className="brand-name"><span>PARÓQUIA</span><strong>Nossa Senhora da Saúde</strong></span></a>
        <span className="footer-note">Fé que acolhe. Comunidade que transforma.</span>
        <a href="#inicio" className="back-top">VOLTAR AO TOPO ↑</a>
      </footer>
    </main>
  );
}
