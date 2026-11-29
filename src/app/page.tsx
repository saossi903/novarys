import ContactForm from "./contact-form";

const services = [
  { n: "01", title: "DÃ©veloppement digital", desc: "Sites web, applications et plateformes mÃ©tier conÃ§us pour vos usages rÃ©els.", details: "Web Â· Mobile Â· Automatisation" },
  { n: "02", title: "Infrastructures & rÃ©seaux", desc: "Des systÃ¨mes fiables, structurÃ©s et sÃ©curisÃ©s pour soutenir vos opÃ©rations.", details: "RÃ©seaux Â· Maintenance Â· SÃ©curitÃ© IT" },
  { n: "03", title: "Transformation numÃ©rique", desc: "Nous aidons votre organisation Ã  simplifier ses mÃ©thodes et Ã  mieux exploiter le numÃ©rique.", details: "Conseil Â· Digitalisation Â· IntÃ©gration" },
  { n: "04", title: "Solutions de gestion", desc: "Des outils pratiques pour organiser les documents, suivre les activitÃ©s et mieux dÃ©cider.", details: "Gestion Â· Suivi Â· Tableaux de bord" },
];

const steps = [
  ["01", "Ã‰couter", "Comprendre votre activitÃ©, vos contraintes et ce que vous souhaitez amÃ©liorer."],
  ["02", "Structurer", "DÃ©finir une rÃ©ponse adaptÃ©e, avec des prioritÃ©s et un pÃ©rimÃ¨tre clairs."],
  ["03", "Construire", "DÃ©velopper, configurer et intÃ©grer la solution avec mÃ©thode."],
  ["04", "Faire Ã©voluer", "Rester disponible pour ajuster et faire progresser les outils."],
];

const whatsapp = "https://wa.me/22997398723";

function Arrow() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M6 4h10v10" /></svg>;
}

export default function Home() {
  return (
    <main>
      <header className="header">
        <div className="wrap header-row">
          <a className="wordmark" href="#top" aria-label="NOVARYS, accueil">
            <span className="wordmark-symbol">N<span>/</span></span>
            <span className="wordmark-name">NOVARYS<small>TECHNOLOGY &amp; BUSINESS SOLUTIONS</small></span>
          </a>
          <nav className="nav">
            <a href="#expertises">Expertises</a><a href="#methode">MÃ©thode</a><a href="#agence">L'agence</a>
          </nav>
          <a className="header-link" href="#contact">Parlons de votre projet <Arrow /></a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="wrap hero-wrap">
          <div className="hero-index"><span>01 / 04</span><span>TECHNOLOGY Â· BUSINESS Â· SOLUTIONS</span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="overline">LE PARTENAIRE DE VOS PROJETS NUMÃ‰RIQUES</p>
              <h1>La technologie<br/>doit <i>faire avancer</i><br/>votre activitÃ©.</h1>
              <p className="hero-lead">NOVARYS accompagne les entreprises et les organisations dans la conception de solutions numÃ©riques utiles, fiables et adaptÃ©es Ã  leurs rÃ©alitÃ©s.</p>
              <div className="hero-buttons"><a className="btn btn-dark" href="#expertises">Explorer nos expertises <Arrow /></a><a className="under-link" href="#agence">DÃ©couvrir NOVARYS <span>â†—</span></a></div>
            </div>
            <div className="hero-art" aria-label="Composition graphique abstraite reprÃ©sentant les connexions et les systÃ¨mes">
              <div className="art-top">NOVARYS / STUDIO<br/>DIGITAL SYSTEMS</div>
              <div className="art-lines"><span/><span/><span/><span/></div>
              <div className="art-disc"><b>N</b><small>CONNECTER<br/>CONSTRUIRE<br/>Ã‰VOLUER</small></div>
              <div className="art-label label-a">01 â€” DIGITAL</div><div className="art-label label-b">02 â€” SYSTEMS</div>
              <div className="art-coordinate">06Â°22' N<br/>02Â°25' E</div>
            </div>
          </div>
          <div className="hero-foot"><span>DES SOLUTIONS CONCRÃˆTES</span><span className="foot-rule"/><span>UNE VISION Ã€ LONG TERME</span></div>
        </div>
      </section>

      <section className="manifesto"><div className="wrap manifesto-row"><span className="section-no">NOTRE CONVICTION</span><p>La bonne technologie n'est pas celle qui impressionne.<br/><strong>C'est celle qui rÃ©sout le bon problÃ¨me.</strong></p><span className="manifesto-mark">N.</span></div></section>

      <section className="section expertise" id="expertises">
        <div className="wrap">
          <div className="section-head"><div><p className="overline blue">CE QUE NOUS FAISONS</p><h2>Des compÃ©tences<br/><i>au service du terrain.</i></h2></div><p className="section-intro">Du socle informatique aux outils mÃ©tier, nous rÃ©unissons plusieurs expertises pour rÃ©pondre aux besoins concrets de votre structure.</p></div>
          <div className="service-list">
            {services.map(s=><article className="service-row" key={s.n}><span className="service-no">{s.n}</span><div className="service-main"><h3>{s.title}</h3><p>{s.desc}</p><small>{s.details}</small></div><a className="round-arrow" href="#contact" aria-label={`Contacter NOVARYS pour ${s.title}`}><Arrow/></a></article>)}
          </div>
        </div>
      </section>

      <section className="agency" id="agence"><div className="wrap agency-grid">
        <div className="agency-stamp"><span>NOVARYS</span><b>TECHNOLOGY<br/>&amp; BUSINESS<br/>SOLUTIONS</b><small>INDEPENDENT DIGITAL PARTNER / 2026</small></div>
        <div className="agency-copy"><p className="overline">L'AGENCE</p><h2>Comprendre votre mÃ©tier.<br/><i>MaÃ®triser la technique.</i></h2><p>NOVARYS est une agence de solutions technologiques qui place les besoins de ses clients au centre de chaque intervention. Notre rÃ´le : rendre les systÃ¨mes plus simples, les outils plus pertinents et les opÃ©rations plus fluides.</p><p>Nous travaillons avec les entreprises, entrepreneurs, institutions et porteurs de projets qui souhaitent faire du numÃ©rique un vÃ©ritable levier de progression.</p><a className="under-link dark-under" href="#contact">Ã‰changeons sur vos besoins <span>â†—</span></a></div>
      </div></section>

      <section className="section method" id="methode"><div className="wrap">
        <div className="section-head"><div><p className="overline blue">NOTRE MÃ‰THODE</p><h2>Du premier Ã©change<br/><i>Ã  la mise en Å“uvre.</i></h2></div><p className="section-intro">Un processus clair, sans complexitÃ© inutile. Chaque Ã©tape est pensÃ©e pour garder le projet alignÃ© sur vos objectifs.</p></div>
        <div className="steps">{steps.map(([n,t,d])=><article className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div></section>

      <section className="contact" id="contact"><div className="wrap contact-layout">
        <div className="contact-copy"><p className="overline">PRENONS CONTACT</p><h2>Parlons de ce<br/>que vous voulez<br/><i>faire avancer.</i></h2><p>PrÃ©sentez-nous votre besoin. Nous reviendrons vers vous pour Ã©changer sur la meilleure maniÃ¨re d'avancer.</p>
          <a className="whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><span className="wa-icon">â—”</span><span><b>Ã‰crire sur WhatsApp</b><small>RÃ©ponse directe Â· +229 97 39 87 23</small></span><Arrow/></a>
          <div className="email-note"><span>OU PAR E-MAIL</span><a href="mailto:Rodriguesaossi96@gmail.com">Rodriguesaossi96@gmail.com</a></div>
        </div>
        <div className="form-panel"><div className="form-heading"><span>FORMULAIRE DE CONTACT</span><span>01 â€” 02</span></div><ContactForm/></div>
      </div></section>

      <footer className="footer"><div className="wrap footer-top"><a className="wordmark footer-brand" href="#top"><span className="wordmark-symbol">N<span>/</span></span><span className="wordmark-name">NOVARYS<small>TECHNOLOGY &amp; BUSINESS SOLUTIONS</small></span></a><p>La technologie, avec une direction.</p><a href="#top" className="back-top">RETOUR EN HAUT â†‘</a></div><div className="wrap footer-bottom"><span>Â© 2026 NOVARYS. Tous droits rÃ©servÃ©s.</span><span>Technology &amp; Business Solutions Â· BÃ©nin</span></div></footer>
    </main>
  );
}
