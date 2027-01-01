import Link from "next/link";
import { ArrowLeft, Cross } from "lucide-react";

export default function EntrarPage() {
  return (
    <main className="entry-page">
      <Link className="entry-back" href="/"><ArrowLeft size={16} /> Voltar ao site</Link>
      <div className="entry-panel">
        <span className="entry-mark"><Cross size={25} strokeWidth={1.2} /></span>
        <span className="eyebrow dark"><i /> AMBIENTE DA COMUNIDADE</span>
        <h1>Acesso à<br /><em>comunidade.</em></h1>
        <p>O ambiente interno é destinado aos membros das pastorais, movimentos e equipes da paróquia.</p>
        <div className="entry-note">
          <strong>Acesso controlado</strong>
          <span>As contas são disponibilizadas pela administração paroquial. O cadastro não é aberto ao público.</span>
        </div>
        <Link className="entry-home" href="/">Voltar à página inicial <ArrowLeft size={15} /></Link>
      </div>
    </main>
  );
}