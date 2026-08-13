import React from "react";
import "./StateAdvisoryCouncil.css";

interface CouncilMember {
  name: string;
  image?: string;
}

const councilMembers: CouncilMember[] = [
  {
    name: "Syed Zamiruddin Qadri",
    image: "",
  },
  {
    name: "Rizwan ur Rahman Khan",
    image: "",
  },
  {
    name: "Tawfiq Aslam Khan",
    image: "",
  },
  {
    name: "Dr. Salim Khan",
    image: "",
  },
  {
    name: "Mohammad Zafar Ansari",
    image: "",
  },
  {
    name: "Abdul Haseeb Bhatkar",
    image: "",
  },
  {
    name: "Javed Makrram Siddiqui",
    image: "",
  },
  {
    name: "Muhammad Abdul Jalil",
    image: "",
  },
  {
    name: "Shaikh Mateen",
    image: "",
  },
  {
    name: "Mohammad Azharuddin",
    image: "",
  },
  {
    name: "Dr. Anwaar Siddiqui",
    image: "",
  },
  {
    name: "Laeeq Ahmed Qazi",
    image: "",
  },
  {
    name: "Sayyed Azeez Mohyuddin",
    image: "",
  },
  {
    name: "Sheikh Abdul Mujeeb",
    image: "",
  },
  {
    name: "Muhammad Aslam Ghazi",
    image: "",
  },
  {
    name: "Sohail Ameer Shaikh",
    image: "",
  },
  {
    name: "Mujtaba Farooq",
    image: "",
  },
];

const StateAdvisoryCouncil: React.FC = () => {
  return (
    <div className="advisory-page">

      {/* =========================
          PAGE HERO
      ========================== */}
      <section className="advisory-hero">
        <div className="advisory-hero-overlay" />

        <div className="advisory-hero-content">
          <p className="hero-label">Leadership</p>

          <h1>State Advisory Council</h1>

          <p className="hero-description">
            Members of JIH MH State Advisory Council
          </p>
        </div>
      </section>


      {/* =========================
          MAIN CONTENT
      ========================== */}
      <main className="advisory-main">

        <section className="advisory-content">

          {/* Section Heading */}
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

                {/* Image */}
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


                {/* Member Information */}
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