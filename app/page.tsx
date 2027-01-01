"use client";

import { ArrowDown, ArrowRight, Cross, Menu } from "lucide-react";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Paróquia Nossa Senhora da Saúde, início">
          <span className="brand-mark"><Cross size={22} strokeWidth={1.35} /></span>
          <span className="brand-name">Paróquia <strong>Nossa Senhora da Saúde</strong></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#historia">A Paróquia</a>
          <a href="#vida">Vida pastoral</a>
          <a href="#acessar" className="nav-access">Acessar <ArrowRight size={15} /></a>
        </nav>
        <button className="mobile-menu" aria-label="Abrir menu"><Menu size={22} /></button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-image" aria-hidden="true">
          <div className="image-wash" />
          <div className="image-placeholder">
            <span className="placeholder-cross"><Cross size={42} strokeWidth={0.8} /></span>
            <span>Fotografia oficial da padroeira</span>
          </div>
        </div>
        <div className="hero-content">
          <span className="eyebrow"><i /> Fé que acolhe. Comunidade que transforma.</span>
          <h1>Uma casa de fé,<br /><em>saúde e esperança.</em></h1>
          <p>Um lugar de encontro com Deus, de comunhão e de serviço. Seja bem-vindo à nossa comunidade.</p>
          <a className="text-link" href="#historia">Conheça nossa paróquia <ArrowDown size={16} /></a>
        </div>
        <div className="hero-index"><span>01</span><i /> <span>PARÓQUIA NOSSA SENHORA DA SAÚDE</span></div>
      </section>

      <section className="access-section" id="acessar">
        <div className="access-copy">
          <span className="eyebrow dark"><i /> AMBIENTE DA COMUNIDADE</span>
          <h2>A vida da paróquia<br />também acontece <em>por aqui.</em></h2>
          <p>Um espaço reservado para quem faz parte das pastorais, movimentos e serviços da nossa comunidade.</p>
        </div>
        <a className="access-card" href="/entrar">
          <span className="access-number">01 / ACESSO RESTRITO</span>
          <span className="access-title">Acessar</span>
          <span className="access-description">Entre no ambiente interno da paróquia.</span>
          <span className="access-arrow"><ArrowRight size={21} /></span>
        </a>
      </section>

      <section className="intro-section" id="historia">
        <span className="eyebrow dark"><i /> NOSSA HISTÓRIA</span>
        <div className="intro-grid">
          <h2>Uma comunidade<br />que caminha <em>unida.</em></h2>
          <p>Há uma história de fé, dedicação e acolhimento em cada celebração, em cada pastoral e em cada pessoa que faz parte desta comunidade. Em breve, você poderá conhecer mais sobre nossa trajetória.</p>
        </div>
      </section>

      <footer className="site-footer" id="vida">
        <a className="brand footer-brand" href="#inicio">
          <span className="brand-mark"><Cross size={20} strokeWidth={1.35} /></span>
          <span className="brand-name">Paróquia <strong>Nossa Senhora da Saúde</strong></span>
        </a>
        <span>Uma comunidade de fé e esperança.</span>
      </footer>
    </main>
  );
}