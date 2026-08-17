import React from "react";
import "./StateAdvisoryCouncil.css";
import stateadvisory from "../../assets/hero/Stateadvisory.jpg";


import PageHero from "../../components/PageHero/PageHero";
import heroImage from "../../assets/home/hero.png";

// =========================
// COUNCIL MEMBER IMAGES
// =========================

import syedZameeruddin from "../../assets/Leadership/stateadvisory/Syed-Zameeruddin.png";
import rizwanUrRahman from "../../assets/Leadership/stateadvisory/Rizwan-ur-Rahman-Khan.png";
import tawfiqAslam from "../../assets/Leadership/stateadvisory/Tawfiq-Aslam-Khan-.png";
import drSalimKhan from "../../assets/Leadership/stateadvisory/Salim.png";
import mohammadZafarAnsari from "../../assets/Leadership/stateadvisory/Zafar.png";
import abdulHaseebBhatkar from "../../assets/Leadership/stateadvisory/Abdulhaseeb.png";
import javedMakrramSiddiqui from "../../assets/Leadership/stateadvisory/Javed.png";
import muhammadAbdulJalil from "../../assets/Leadership/stateadvisory/Abdulhaseeb.png";
import shaikhMateen from "../../assets/Leadership/stateadvisory/mateen.png";
import mohammadAzharuddin from "../../assets/Leadership/stateadvisory/azar.png";
import drAnwaarSiddiqui from "../../assets/Leadership/stateadvisory/anwar.png";
import laeeqAhmedQazi from "../../assets/Leadership/stateadvisory/Laeeq.png"
import sayyedAzeezMohyuddin from "../../assets/Leadership/stateadvisory/Azeez.png";
import sheikhAbdulMujeeb from "../../assets/Leadership/stateadvisory/Abdulmujeeb.png";
import muhammadAslamGhazi from "../../assets/Leadership/stateadvisory/Aslam.png";
import sohailAmeerShaikh from "../../assets/Leadership/stateadvisory/Ameer.png";
import mujtabaFarooq from "../../assets/Leadership/stateadvisory/Farooq.png";

interface CouncilMember {
  name: string;
  image?: string;
}

const councilMembers: CouncilMember[] = [
  {
    name: "Syed Zamiruddin Qadri",
    image: syedZameeruddin,
  },
  {
    name: "Rizwan ur Rahman Khan",
    image: rizwanUrRahman,
  },
  {
    name: "Tawfiq Aslam Khan",
    image: tawfiqAslam,
  },
  {
    name: "Dr. Salim Khan",
    image: drSalimKhan,
  },
  {
    name: "Mohammad Zafar Ansari",
    image: mohammadZafarAnsari,
  },
  {
    name: "Abdul Haseeb Bhatkar",
    image: abdulHaseebBhatkar,
  },
  {
    name: "Javed Makrram Siddiqui",
    image: javedMakrramSiddiqui,
  },
  {
    name: "Muhammad Abdul Jalil",
    image: "",
  },
  {
    name: "Shaikh Mateen",
    image: shaikhMateen,
  },
  {
    name: "Mohammad Azharuddin",
    image: mohammadAzharuddin,
  },
  {
    name: "Dr. Anwaar Siddiqui",
    image: drAnwaarSiddiqui,
  },
  {
    name: "Laeeq Ahmed Qazi",
    image: laeeqAhmedQazi,
  },
  {
    name: "Sayyed Azeez Mohyuddin",
    image: sayyedAzeezMohyuddin,
  },
  {
    name: "Sheikh Abdul Mujeeb",
    image: sheikhAbdulMujeeb,
  },
  {
    name: "Muhammad Aslam Ghazi",
    image: muhammadAslamGhazi,
  },
  {
    name: "Sohail Ameer Shaikh",
    image: sohailAmeerShaikh,
  },
  {
    name: "Mujtaba Farooq",
    image: mujtabaFarooq,
  },
];

const StateAdvisoryCouncil: React.FC = () => {
  return (
    <div className="advisory-page">

      {/* =========================
          PAGE HERO
      ========================== */}

      <PageHero
      
        title="State Advisory Council"
        breadcrumb="Home / State Advisory Council"
        alt="Jamaat-e-Islami Hind Maharashtra State Advisory Council"
         heroImage={stateadvisory}
      />

      {/* =========================
          MAIN CONTENT
      ========================== */}

      <main className="advisory-main">

        <section className="advisory-content">

          {/* =========================
              SECTION HEADING
          ========================== */}

          <div className="advisory-heading">

            <p className="advisory-subheading">
              Our Council
            </p>

            <h2>
              Members of JIH MH State Advisory Council
            </h2>

            <div className="heading-line" />

          </div>

          {/* =========================
              MEMBER CARDS
          ========================== */}

          <div className="advisory-grid">

            {councilMembers.map((member, index) => (

              <article
                className="advisory-card"
                key={`${member.name}-${index}`}
              >

                {/* =========================
                    MEMBER IMAGE
                ========================== */}

                <div className="member-image-wrapper">

                  {member.image ? (

                    <img
                      src={member.image}
                      alt={member.name}
                      className="member-image"
                    />

                  ) : (

                    <div className="member-avatar">
                      {member.name.charAt(0).toUpperCase()}
                    </div>

                  )}

                </div>

                {/* =========================
                    MEMBER INFORMATION
                ========================== */}

                <div className="member-content">

                  <h3>
                    {member.name}
                  </h3>

                  <span className="member-role">
                    State Advisory Council Member
                  </span>

                </div>

              </article>

            ))}

          </div>

        </section>

      </main>

    </div>
  );
};

export default StateAdvisoryCouncil;