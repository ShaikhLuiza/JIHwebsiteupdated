import React from "react";
import "./Values.css";

import PageHero from "../../components/PageHero/PageHero";

import heroImage from "../../assets/home/hero.png";

const Values: React.FC = () => {
  return (
    <div className="values-page">

      {/* =========================
          PAGE HERO
      ========================== */}

      <PageHero
        image={heroImage}
        title="Values"
        breadcrumb="Home / Values"
      />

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

              <h2>
                Our Values
              </h2>

            </div>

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