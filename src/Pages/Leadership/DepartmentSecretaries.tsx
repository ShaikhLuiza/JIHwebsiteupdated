import React from "react";
import "./DepartmentSecretaries.css";

interface DepartmentSecretary {
  name: string;
  designation: string;
  department: string;
}

const departmentSecretaries: DepartmentSecretary[] = [
  {
    name: "Mohammed Abdul Jaleel",
    designation: "Secretary",
    department: "Event Content Planing And Content Generation",
  },
  {
    name: "Mohammed Azharuddin",
    designation: "Secretary",
    department: "Event Content Planing And Content Generation",
  },
  {
    name: "Abdul Wajed Quadri",
    designation: "Secretary",
    department: "Parichay Program O Pravachan Program ,Youtube Channels",
  },
  {
    name: "Mohammed Javed Shaikh",
    designation: "Secretary",
    department: "HRD",
  },
  {
    name: "Mohammad Sami",
    designation: "Director",
    department: "TWD (Tribal Welfare And Development)",
  },
  {
    name: "Quraishi Mohammed Fazlurrahman",
    designation: "Incharge",
    department: "Community Empowerment",
  },
  {
    name: "Aafaqur Rahman Khan",
    designation: "Incharge",
    department: "Jamati Wufud",
  },
  {
    name: "Shaikh Imtiyaz Ahmed",
    designation: "Incharge",
    department:
      "Mobile Book Vane, IIC, New Letrature And Audio Book Preparation",
  },
  {
    name: "Mohammad Ibrahim Khan",
    designation: "Incharge",
    department: "Rabta E Arkan",
  },
  {
    name: "Sayyed Misbahuddin Hashmi",
    designation: "Incharge",
    department: "Rabta E Arkan",
  },
  {
    name: "Syed Wajid",
    designation: "Incharge",
    department: "Aid Verification",
  },
  {
    name: "Abdul Qavi Falahi",
    designation: "Convenor",
    department: "Counselling Centeres",
  },
  {
    name: "Akhtarul Islam",
    designation: "Convenor",
    department: "Suffa Islami Makatib",
  },
  {
    name: "Haamid Husain",
    designation: "Convenor",
    department:
      "Masajid Barae Markaz E Talim O Tarbiyat And Misali Basti",
  },
  {
    name: "Mohammad Mazher Farooque",
    designation: "Convenor",
    department: "Nagrik Swidha Kendra",
  },
  {
    name: "Naseer Islahi",
    designation: "Incharge",
    department: "Khutbat E Juma",
  },
  {
    name: "Shaikh Abdul Mujeeb",
    designation: "Secretary",
    department: "Milli O Mulki Masael",
  },
  {
    name: "Mohammad Mazher Farooque",
    designation: "Secretary",
    department: "Idarajat",
  },
  {
    name: "Mohd. Younus",
    designation: "Secretary",
    department: "Microfinance",
  },
  {
    name: "Mohammad Anwar Hussain",
    designation: "Secretary",
    department: "Tahqeeq O Tasneef",
  },
  {
    name: "Arshad Shaikh",
    designation: "Secretary",
    department: "Print And Electronic Media",
  },
  {
    name: "Rizwan Ahmed Khatik",
    designation: "Secretary",
    department: "Digital Media",
  },
  {
    name: "Rafik Ji Sayyed",
    designation: "Secretary",
    department: "Dharmik Jan Morcha W Sadbhavna Manch",
  },
  {
    name: "Bushra Nahid",
    designation: "Secretary",
    department: "Children Islamic Organisation",
  },
  {
    name: "Faheemuddin Falahi",
    designation: "Secretary",
    department: "Auqaf",
  },
  {
    name: "Syed Aziz Mohiuddin",
    designation: "Chairman",
    department: "Markazi Talimi Board Maharshtra",
  },
  {
    name: "Syed Naser Hussain",
    designation: "Secretary",
    department: "Talimi Board",
  },
  {
    name: "Mohammad Sajid",
    designation: "Incharge",
    department: "Alternet Media",
  },
  {
    name: "Mohammad Naeem",
    designation: "Incharge",
    department: "Sehat O Tibbi Rahnumai",
  },
  {
    name: "Nihal Sagheer",
    designation: "Co-Ordinator",
    department: "Public Relation",
  },
  {
    name: "Dr Md Aslam",
    designation: "Secretary",
    department: "EDC (Entrepreneurship Development Cell)",
  },
  {
    name: "Abdul Naeem",
    designation: "Assistant Secretary",
    department: "Talent And Skill Development",
  },
  {
    name: "Aquil Mirza",
    designation: "Secretary",
    department: "Tausee O Istehkam",
  },
  {
    name: "Shaikh Karimuddin",
    designation: "Secretary",
    department: "Shoba E Maliyat Internal",
  },
  {
    name: "Sajida Parveen",
    designation: "Secretary",
    department: "Khwateen",
  },
  {
    name: "Mohammed Kareem Shaikh",
    designation: "Zonal Auditor",
    department: "",
  },
  {
    name: "Jaweed Iqbal",
    designation: "Incharge",
    department: "Jaidado Ka Record",
  },
  {
    name: "Md Shafiuddin Farooqui",
    designation: "Assistant Secretary",
    department: "Dharmik Jan Morcha W Sadbhavna Manch",
  },
  {
    name: "Shakir Shaikh",
    designation: "Assistant Secretary",
    department: "Milli O Mulki Masael",
  },
  {
    name: "Shabbir Ahmed Patel",
    designation: "Assistant Secretary",
    department: "Shoba E Maliyat External",
  },
  {
    name: "Naseer Islahi",
    designation: "President",
    department: "Majlis Ul Ulema",
  },
  {
    name: "Shaikh Mohammad Rafique",
    designation: "President",
    department: "Youth Movement of Maharashtra",
  },
  {
    name: "Hussain Khan M. Khan",
    designation: "Incharge",
    department: "Shetkari Vikaas Manch",
  },
];

const PersonAvatar: React.FC = () => {
  return (
    <div className="person-avatar">
      <svg
        className="avatar-person-icon"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Head */}
        <circle
          cx="100"
          cy="65"
          r="32"
          fill="#ffffff"
        />

        {/* Body */}
        <path
          d="M42 175c4-43 28-68 58-68s54 25 58 68H42z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
};

const DepartmentSecretaries: React.FC = () => {
  return (
    <div className="department-page">

      {/* =========================================
          HERO
      ========================================= */}

      <section className="department-hero">
        <div className="department-hero-overlay" />

        <div className="department-hero-content">

          <p className="hero-label">
            Leadership
          </p>

          <h1>
            Departments Secretaries
          </h1>

          <p className="hero-description">
            Meet the secretaries, convenors, coordinators and incharges
            responsible for various departments of Jamaat-e-Islami Hind,
            Maharashtra.
          </p>

        </div>
      </section>


      {/* =========================================
          MAIN CONTENT
      ========================================= */}

      <main className="department-main">

        <section className="department-content">

          {/* =========================================
              HEADING
          ========================================= */}

          <div className="department-heading">

            <p className="department-subheading">
              Our Leadership
            </p>

            <h2>
              Departments Secretaries
            </h2>

            <div className="heading-line" />

          </div>


          {/* =========================================
              DEPARTMENT GRID
          ========================================= */}

          <div className="department-grid">

            {departmentSecretaries.map((person, index) => (

              <article
                className="department-card"
                key={`${person.name}-${person.designation}-${index}`}
              >

                {/* =========================================
                    PERSON AVATAR
                ========================================= */}

                <div className="department-image-wrapper">

                  <PersonAvatar />

                </div>


                {/* =========================================
                    CARD CONTENT
                ========================================= */}

                <div className="department-card-content">

                  <h3>
                    {person.name}
                  </h3>

                  <p className="department-designation">
                    {person.designation}
                  </p>


                  {/* =========================================
                      RESPONSIBILITY
                  ========================================= */}

                  {person.department && (
                    <div className="department-role">

                      <span className="role-label">
                        Department / Responsibility
                      </span>

                      <p>
                        {person.department}
                      </p>

                    </div>
                  )}

                </div>

              </article>

            ))}

          </div>

        </section>

      </main>

    </div>
  );
};

export default DepartmentSecretaries;