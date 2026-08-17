import React from "react";
import "./StateLeadership.css";
import state from "../../assets/hero/state.jpg";

import PageHero from "../../components/PageHero/PageHero";

import heroImage from "../../assets/home/hero.png";

// =====================================================
// LEADER IMAGES
// =====================================================

import leader1Img from "../../assets/Leadership/stateleaders/Maulana-Mohammed-Ilyas-Khan-Falahi-1.png";
import leader2Img from "../../assets/Leadership/stateleaders/Syed-Zameeruddin.png";
import leader3Img from "../../assets/Leadership/stateleaders/Abdul-Haseeb-Bhatkar.png";
import leader4Img from "../../assets/Leadership/stateleaders/mohd-Zafar.png";
import leader5Img from "../../assets/Leadership/stateleaders/Mohammed-Zubair-Ahmed-Khan.png";
import leader6Img from "../../assets/Leadership/stateleaders/Laeeq-Ahmed-1.png";

// =====================================================
// LEADER INTERFACE
// =====================================================

interface Leader {
  name: string;
  designation: string;
  image?: string;
}

// =====================================================
// LEADERS DATA
// =====================================================

const leaders: Leader[] = [
  {
    name: "Maulana Mohammed Ilyas Khan Falahi",
    designation: "Amir-e-Halqa",
    image: leader1Img,
  },
  {
    name: "Syed Zameeruddin Quadri",
    designation: "Muawin Amir-e-Halqa",
    image: leader2Img,
  },
  {
    name: "Abdul Haseeb Bhatkar",
    designation: "Muawin Amir-e-Halqa",
    image: leader3Img,
  },
  {
    name: "Mohammad Zafar Ansari",
    designation: "Secretary Halqa",
    image: leader4Img,
  },
  {
    name: "Mohammed Zubair Ahmed Khan",
    designation: "Joint Secretary Halqa",
    image: leader5Img,
  },
  {
    name: "Laeeq Ahmed Qazi",
    designation: "Joint Secretary Halqa",
    image: leader6Img,
  },
];

// =====================================================
// STATE LEADERSHIP COMPONENT
// =====================================================

const StateLeadership: React.FC = () => {
  return (
    <div className="state-leadership-page">

      {/* =====================================================
          PAGE HERO
          SAME HERO COMPONENT AS HISTORY PAGE
      ===================================================== */}

      <PageHero
        
        title="State Leadership"
        breadcrumb="Home / State Leadership"
        heroImage={state}
     
      />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="leadership-main">

        <section className="leadership-content">

          {/* =====================================================
              SECTION HEADING
          ===================================================== */}

          <div className="leadership-heading">

            <p className="leadership-subheading">
              Our Leadership
            </p>

            <h2>
              Meet Our State Leaders
            </h2>

            <div className="heading-line" />

          </div>

          {/* =====================================================
              LEADERS GRID
          ===================================================== */}

          <div className="leaders-grid">

            {leaders.map((leader, index) => (

              <article
                className="leader-card"
                key={`${leader.name}-${index}`}
              >

                {/* =====================================================
                    IMAGE
                ===================================================== */}

                <div className="leader-image-wrapper">

                  {leader.image ? (
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="leader-image"
                    />
                  ) : (
                    <div className="leader-image-placeholder">
                      <span>Leader Photo</span>
                    </div>
                  )}

                </div>

                {/* =====================================================
                    CARD CONTENT
                ===================================================== */}

                <div className="leader-card-content">

                  <h3>
                    {leader.name}
                  </h3>

                  <p>
                    {leader.designation}
                  </p>

                </div>

              </article>

            ))}

          </div>

        </section>

      </main>

    </div>
  );
};

export default StateLeadership;