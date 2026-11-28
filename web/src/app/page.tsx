export default function HomePage() {
  return (
    <main className="page-shell">
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>Mana Millets<br />Mana Aarogyam</span>
        </a>
        <div className="nav-links">
          <a href="#about">Our approach</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <p className="eyebrow">Everyday food, rooted in tradition</p>
        <h1>Good food.<br /><span>Better everyday habits.</span></h1>
        <p className="hero-copy">
          We are building a simpler way to enjoy millet-based food, with
          carefully prepared rotis and convenient ordering.
        </p>
        <a className="primary-link" href="#products">Explore what we make</a>
      </section>

      <section className="content-grid" id="about">
        <article className="content-card">
          <p className="eyebrow">Our approach</p>
          <h2>Traditional grains, made practical.</h2>
          <p>
            Our goal is to make millet-based meals easier to bring into
            everyday routines. Product details and ordering will be added
            as the platform develops.
          </p>
        </article>
        <article className="content-card" id="products">
          <p className="eyebrow">Coming next</p>
          <h2>A simple way to order.</h2>
          <p>
            The storefront, subscriptions, branch fulfilment and order
            management will be introduced in the next development stages.
          </p>
        </article>
      </section>

      <footer id="contact">
        <span>Mana Millets Mana Aarogyam</span>
        <span>Phase 1 website foundation</span>
      </footer>
    </main>
  );
}
