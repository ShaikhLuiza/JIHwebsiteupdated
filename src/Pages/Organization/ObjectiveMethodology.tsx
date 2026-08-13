import React from "react";
import "./ObjectiveMethodology.css";

const ObjectiveMethodology: React.FC = () => {
  return (
    <div className="objective-page">

      {/* =========================
          PAGE HEADER
      ========================== */}
      <section className="objective-hero">
        <div className="objective-hero-overlay" />

        <div className="objective-hero-content">
          <div>
            <p className="hero-label">Organization</p>

            <h1>Objective and Methodology</h1>

            <p className="hero-description">
              Learn about the objective and methodology that guide the
              activities and work of Jamaat-e-Islami Hind.
            </p>
          </div>
        </div>
      </section>


      {/* =========================
          MAIN CONTENT
      ========================== */}
      <main className="objective-main">

        <article className="objective-card">

          {/* =========================
              OBJECTIVE
          ========================== */}
          <section className="objective-section">

            <div className="section-heading">
              <p className="section-subheading">
                Our Purpose
              </p>

              <h2>Objective</h2>
            </div>

            <div className="objective-text">
              <p>
                ‘Iqaamat-e-Deen’ is our objective. The term Iqaamat-e-Deen’
                literally means establishing and upholding the Islamic way
                of life, which is the duty of every Muslim. We convey the
                message of God (Deen) to all human beings and urge them to
                make it the guiding principle in all the arenas of their
                lives including individual and collective ones. The real
                motive of which is solely the achievement of divine pleasure
                and success in the Hereafter.
              </p>
            </div>

          </section>


          {/* =========================
              DIVIDER
          ========================== */}
          <div className="objective-divider" />


          {/* =========================
              METHODOLOGY
          ========================== */}
          <section className="objective-section">

            <div className="section-heading">
              <p className="section-subheading">
                Our Approach
              </p>

              <h2>Methodology</h2>
            </div>

            <div className="objective-text">

              <p>
                The Quran and the <em>Sunna</em> shall form the basis of all
                the JIH’s activities. All other things shall be kept in view
                secondarily, and only to the extent to which these could be
                accommodated in accordance with the Quran and the
                <em> Suuna</em>. In all its actions the JIH shall be bound by
                moral limits and shall never adopt such means or ways which
                are against truth and honesty or through which may come about
                communal hatred, class struggle and ‘<em>Fasaad fil arz</em>’,
                which signifies social chaos, discord, anarchy, corruption and
                mischief in the land.
              </p>

              <p>
                For the achievement of its Objective the JIH shall adopt
                constructive and peaceful methods; that is, it shall reform
                the mental outlook, character and conduct through propagation
                (of Islam), instruction and dissemination of Islamic ideas,
                and thus shall train public opinion in order to bring about
                the desired righteous revolution in the social life of the
                country.
              </p>

            </div>

          </section>



        </article>

      </main>

    </div>
  );
};

export default ObjectiveMethodology;