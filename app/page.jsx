import { site, steps, benefits } from "../lib/site";

const wa = (msg) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export default function Home() {
  return (
    <>
      <header className="nav">
        <span className="logo">{site.name}</span>
        <nav>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#beneficios">Beneficios</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">Marcos y lentes ópticos</p>
          <h1>{site.tagline}</h1>
          <p className="lead">{site.description}</p>
          <div className="cta">
            <a className="btn primary" href={wa("Hola, quiero ver el catálogo de marcos.")}>
              Pedir catálogo por WhatsApp
            </a>
            <a className="btn" href="#como-funciona">Ver cómo funciona</a>
          </div>
        </section>

        <section id="como-funciona" className="section">
          <h2>Cómo funciona</h2>
          <div className="grid">
            {steps.map((s) => (
              <article key={s.n} className="card">
                <span className="num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="beneficios" className="section alt">
          <h2>Por qué elegirnos</h2>
          <div className="grid">
            {benefits.map((b) => (
              <article key={b.title} className="card">
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contacto" className="section center">
          <h2>¿Listo para elegir tus lentes?</h2>
          <p>Escríbenos y te ayudamos a encontrar tu marco ideal.</p>
          <a className="btn primary" href={wa("Hola, quiero consultar por unos lentes.")}>
            Escribir por WhatsApp
          </a>
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </>
  );
}
