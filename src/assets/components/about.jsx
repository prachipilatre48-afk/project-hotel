import './About.css';

function About() {
  return (
    <div className="about">
      <aside>
        <h2>ÉLITE</h2>
        <p>Fine Dining & Stay</p>
        <a href="/">Home</a>
        <a href="/hotel">Our Hotels</a>
        <a href="/experience">Experience</a>
        <a href="/about">About Us</a>
        <button onClick={() => window.location.href = '/login'}>Login</button>
      </aside>

      <main>
        <img className="hero" src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80" />

        <h1>A Place to Savour Life</h1>
        <p>Beautiful stays, delicious food, and unforgettable moments.
        We bring comfort, flavour, and warm hospitality together.</p>

        <button onClick={() => window.location.href = '/hotel'}>Explore Our Hotels</button>

        <div className="photos">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" />
          <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80" />
        </div>

        <h2>Our Promise</h2>
        <p>Exceptional hospitality, fresh flavours, and a welcoming
        atmosphere — every visit should feel special.</p>
      </main>
    </div>
  );
}

export default About;