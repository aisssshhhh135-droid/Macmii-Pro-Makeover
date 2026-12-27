
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  const services = [
    {
      title: "Bridal Saree Draping",
      description: "Elegant and professional saree draping for your special day.",
      image: "/images/bridal-saree.jpg",
    },
    {
      title: "Trial Makeup",
      description: "Discover your perfect look before your big occasion.",
      image: "/images/trial-makeup.jpg",
    },
    {
      title: "Bridal Makeup",
      description: "A beautiful bridal makeover for your unforgettable day.",
      image: "/images/bridal-makeup.png",
    },
  ];

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-decoration hero-decoration-one">✧</div>
        <div className="hero-decoration hero-decoration-two">❀</div>

        <p className="hero-welcome">BEAUTY • ELEGANCE • YOU</p>

        <h1 className="hero-brand">Macmii</h1>
        <h2 className="hero-subtitle">PRO MAKEOVER</h2>

        <p className="hero-description">
          Where beauty meets artistry. Let us make your special moments
          unforgettable.
        </p>

        <button
          className="hero-button"
          onClick={() => navigate("/services")}
        >
          Explore Services
        </button>

        <div className="hero-beauty-icons" aria-hidden="true">
          <span>✧</span>
          <span>♡</span>
          <span>✦</span>
        </div>
      </section>

      <section className="home-services">
        <div className="section-heading">
          <p className="section-eyebrow">OUR SPECIALITIES</p>
          <h2>Beauty Services</h2>
          <p>
            A touch of elegance for every occasion.
          </p>
        </div>

        <div className="home-service-grid">
          {services.map((service) => (
            <article className="home-service-card" key={service.title}>
              <div className="home-service-image">
                <img src={service.image} alt={service.title} />
              </div>

              <div className="home-service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <button
                  className="service-link-button"
                  onClick={() => navigate("/services")}
                >
                  View Service →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-bottom-banner">
        <p>YOUR BEAUTY, OUR PASSION</p>
        <h2>Make every moment beautiful.</h2>
        <button
          className="hero-button"
          onClick={() => navigate("/services")}
        >
          Book Your Appointment
        </button>
      </section>
    </main>
  );
}

export default Home;
