import React from "react";
import "./Values.css";

const Values: React.FC = () => {
  return (
    <div className="values-page">

      {/* =========================
          PAGE HEADER
      ========================== */}
      <section className="values-hero">
        <div className="values-hero-overlay" />

        <div className="values-hero-content">
          <div>
            <p className="hero-label">Organization</p>

            <h1>Values</h1>

            <p className="hero-description">
              Discover the values and principles that guide Jamaat-e-Islami
              Hind in its work and service to society.
            </p>
          </div>
        </div>
      </section>


      {/* =========================
          MAIN CONTENT
      ========================== */}
      <main className="values-main">

        <article className="values-card">

          {/* =========================
              OUR VALUES
          ========================== */}
          <section className="values-section">

            <div className="section-heading">
              <p className="section-subheading">
                Principles &amp; Beliefs
              </p>

              <h2>Our Values</h2>
            </div>


            {/* =========================
                BULLET POINTS
            ========================== */}
            <div className="values-text">

              <ul className="values-bullet-list">

                <li>
                  We attach great importance to God consciousness (Taqwa),
                  belief in divine guidance, accountability, fraternity,
                  universal brotherhood, equality before the law, obedience
                  to the Creator, fairness and transparency, kindheartedness,
                  generosity, freedom of expression, steadfastness and
                  perseverance, commitment, love and care for humanity.
                </li>

                <li>
                  We strive towards a society founded on God-consciousness,
                  to achieve peace and justice.
                </li>

                <li>
                  We cherish the establishment of peace and prosperity in our
                  country and the whole world.
                </li>

              </ul>

            </div>

          </section>


        </article>

      </main>

    </div>
  );
};

export default Values;