import React from "react";
import "./LocalLeadership.css";

interface Person {
  name: string;
  location: string;
}

interface District {
  name: string;
  nazim: string;
  umra: Person[];
  nuzma: Person[];
}

const districts: District[] = [
  {
    name: "Ahmed Nagar District",
    nazim: "Sayyed Sajid Hasan",
    umra: [
      { name: "Shaikh Mushtaque", location: "Ahmednagar" },
      { name: "Sayyed Ghaus Mohhammad", location: "Parner" },
      { name: "Abdul Rasheed Khan", location: "Shree Rampur" },
      { name: "Sayyed Sajid Hasan", location: "Takli Miyan" },
    ],
    nuzma: [
      { name: "Hafizuddin", location: "Rahuri" },
      { name: "Mohammad Nadeem Ahmed", location: "Shirdi" },
      { name: "Shaikh Ayaz Mehbub", location: "Tisgaon" },
    ],
  },

  {
    name: "Akola District",
    nazim: "Md. Irfan Khan",
    umra: [
      { name: "Mohammad Zafar", location: "Aale Gaon" },
      { name: "Ahmed Urooj Mudassir", location: "Akola" },
      { name: "Mohamad Arif", location: "Akot" },
      { name: "Mubin-Ur-Rehman", location: "Balapur" },
      { name: "Mudassir Ullah Khan", location: "Barsi Takli" },
      { name: "Syed Abid Syed Hamza", location: "Hathroon" },
      { name: "Sayyed Junaid", location: "Murtuzapur" },
      { name: "Abdul Kareem", location: "Patur" },
    ],
    nuzma: [
      { name: "Mujeebuddin Khan", location: "Ghode Gaon" },
      { name: "Roshan Ali", location: "Bade Adgaon" },
      { name: "ROSHAN ALI", location: "Bade Adgaon" },
    ],
  },

  {
    name: "Amravati District",
    nazim: "Anwar Ahmed Khan",
    umra: [
      { name: "Mohammad Nazim Naaz", location: "Rafique Ahemd Khan" },
      { name: "Rafique Ahemd Khan", location: "Amravati" },
      { name: "Mohammad Arif", location: "Anjangaon Surji" },
      { name: "Mohammad Basheer", location: "Badnera" },
      { name: "Abdul Jameel Ahmad", location: "Chikhaldara" },
      { name: "Mohammed Yunus", location: "Paratwada" },
      { name: "Ayaz Ahmed Farooqi", location: "Chandurbazar" },
      { name: "Asif Ayz", location: "Daryapur" },
    ],
    nuzma: [
      { name: "Abdussaeed", location: "Dharni" },
      { name: "Naushad Ahmed Shaikh", location: "Kusum Kot" },
      { name: "Imran Khan", location: "Ghat Ladki" },
    ],
  },

  {
    name: "Aurangabad City",
    nazim:
      "Salman Mukarram ( Qadeem Shaher ), Abdul Jawwad Quadri( Muavin Nazim e Shaher ), Mujahed Hakeem(Secretary Shaher)",
    umra: [
      { name: "Afroz Ahmed Shaikh", location: "Central Naka" },
      { name: "Qazi Faizan", location: "Chikalthana" },
      { name: "Shujatullah Khan", location: "Delhi Gate" },
      { name: "Makhdumi Hisamuddin", location: "Lal Masjid" },
      { name: "Sheikh Asif Johari", location: "Padegaon" },
      { name: "Mohammed Tahsinoddin", location: "Qadeem Shaher" },
      { name: "Tausifullah Khan", location: "Railway Station" },
      { name: "Deshmukh Md Zafar", location: "Roshan Gate" },
      { name: "Salahuddin", location: "Times Colony" },
      { name: "Shaikh Nasir", location: "Usman Pura" },
    ],
    nuzma: [
      { name: "Ayyub Khan Sahab", location: "karmad" },
      { name: "Shamim Saudagar Sahab", location: "Vaijapur" },
      { name: "Shaikh Abdul Razzaque", location: "Badod Bazar" },
    ],
  },

  {
    name: "Aurangabad District",
    nazim: "Syd Taufique",
    umra: [
      { name: "Iqbal Ahmed Khan", location: "Ajanta" },
      { name: "Aleem Ahmed Qadri", location: "Fardapur" },
      { name: "Pathan Abdul Karim", location: "Gadhe Jalgaon" },
      { name: "Shaikh Saleem", location: "Ghatnandra" },
      { name: "Sayyed Navid", location: "Kannad" },
      { name: "Abdul Quadeer", location: "Khuldabad" },
      { name: "Zakir Hanif Shaikh", location: "Paithan" },
      { name: "Sayyed Saeed Quadri", location: "Sillod" },
      { name: "Md Zubair Qurashi", location: "Shivna" },
    ],
    nuzma: [
      { name: "Ayyub Khan Sahab", location: "Karmad" },
      { name: "Shamim Saudagar Sahab", location: "Vaijapur" },
      { name: "Shaikh Abdul Razzaque", location: "Badod Bazar" },
    ],
  },

  {
    name: "Beed District",
    nazim: "Syed Iftequar",
    umra: [
      { name: "Shaikh Muneeruddin", location: "Ambajogai" },
      { name: "Javed Ali Khan", location: "Beed" },
      { name: "Pathan Amjad Khan", location: "Majalgaon" },
      { name: "Syed Anwar", location: "Parli" },
    ],
    nuzma: [
      { name: "Adv Shaikh Shadab", location: "Dharur" },
    ],
  },

  {
    name: "Bhandara District",
    nazim: "Mazhar Imam",
    umra: [
      { name: "Khalid Husain", location: "Bhandara" },
    ],
    nuzma: [],
  },

  {
    name: "Chandrapur District",
    nazim: "Abdur Rafique Qureshi",
    umra: [
      { name: "Abdul Quadir", location: "Ballarpur" },
      { name: "Rahil Baig Mirza", location: "Chandrapur" },
      { name: "Aktar Azad Ansari", location: "New Majri" },
      { name: "Sayyed Fazal", location: "Rajura" },
    ],
    nuzma: [],
  },

  {
    name: "Dhule District",
    nazim: "Md. Sami",
    umra: [
      { name: "Aasim Zafar", location: "Dhule" },
      { name: "Md Rafique Khan Pathan", location: "Songeer" },
    ],
    nuzma: [],
  },

  {
    name: "Gadhchiroli District",
    nazim: "Abdur Rafique Qureshi",
    umra: [
      { name: "Shaikh Nasir", location: "Allapalli" },
    ],
    nuzma: [],
  },

  {
    name: "Hingoli District",
    nazim: "Shaikh Akhtar",
    umra: [
      { name: "Abdul Rauf", location: "Basmath" },
      { name: "Muhammed Iqbal Jaweed", location: "Hingoli" },
      { name: "Sheik Salimuddin", location: "Akhada Balapur" },
    ],
    nuzma: [],
  },

  {
    name: "Jalgaon District",
    nazim: "Suhail Ameer Shaikh",
    umra: [
      { name: "Mohammed Yunus", location: "Bhusawal" },
      { name: "Shaikh Javed", location: "Chalis Gaon" },
      { name: "Abdul Rauf", location: "Faizpur" },
      { name: "Shaikh Mushtaque Ahmed", location: "Jalgaon" },
      { name: "Waquar Azeem", location: "Pachora" },
      { name: "Shafiuddin Shaikh", location: "Raver" },
    ],
    nuzma: [
      { name: "Shaikh Mohammad Saleem", location: "Erandol" },
      { name: "Syed Ashfaque Syed Asgar Ali", location: "Yawal" },
      { name: "Abdul Majeed Alam Khatik", location: "Chopda" },
      { name: "Qazi Taufique Ahmed", location: "Jamner" },
      { name: "Shaikh Bismillah", location: "Karjot" },
      { name: "Habib Tadvi", location: "Janori" },
    ],
  },

  {
    name: "Jalna District",
    nazim: "Sayyed Shakir",
    umra: [
      { name: "Mohammad Sadique Mazahri", location: "Ambad" },
      { name: "Pathan Mukhtar Khan", location: "Badnapur" },
      { name: "Syed Ashfaq", location: "Bhokardan" },
      { name: "Shaikh Ismail", location: "Jalna" },
      { name: "Mohd Mohsin Khan Pathan", location: "Partur" },
      { name: "Mirza Farhatullah Baig", location: "Ranjani" },
      { name: "Mumtaz Ali", location: "Jafrabad" },
      { name: "Amanullah Khan", location: "Ner" },
    ],
    nuzma: [
      { name: "Shaikh Abid Sardar", location: "Ohana" },
      { name: "Akramshah Nadirshah", location: "Dhawda" },
      { name: "Shaikh Ajaz", location: "Kedarkheda" },
      { name: "Mirza Azmatullah Baig", location: "Kasturbadi" },
      { name: "Abdul Majeed", location: "Khasgaon" },
      { name: "Idris Khan", location: "Temburni" },
      { name: "Aliyaar Khan", location: "Seoly" },
      { name: "Shaikh Samad", location: "Tadegaon" },
      { name: "Abdul Quddus", location: "Ghansawangi" },
    ],
  },

  {
    name: "Kolhapur District",
    nazim: "Ismail Shaikh",
    umra: [
      { name: "Akbar Makandar", location: "Kolhapur" },
      { name: "Riyaz Ahmed", location: "Uchgaon" },
    ],
    nuzma: [
      { name: "Abbas Mulla", location: "Kurundwad" },
    ],
  },

  {
    name: "Latur District",
    nazim: "Shaikh Ikram",
    umra: [
      { name: "Syed Wajib Ali", location: "Gobiyal" },
      { name: "Muhammad Aarif", location: "Latur" },
      { name: "Abdur Rahim Daimi", location: "Udgir" },
    ],
    nuzma: [
      { name: "Sajid Azad", location: "Nilanga" },
      { name: "Dr. Mujahid Shareef", location: "Ausa" },
      { name: "Abdul Aziz Abdul Rashid Khede", location: "Deoni" },
      {
        name: "Mohammed Ishaque Mohammed Yaseen",
        location: "Ahmedpur",
      },
      { name: "Shaikh Naeem Ahmed", location: "Lamjana" },
    ],
  },

  {
    name: "Mumbai District",
    nazim: "Shaikh Humayun",
    umra: [
      { name: "Khaleel Shah", location: "Andheri" },
      { name: "Abu Huraira Siddiqui", location: "Charkop Kandivali" },
      { name: "Mohammed Shibli", location: "Cheeta Camp" },
      { name: "Abdul Azeem", location: "Govandi" },
      { name: "Ataul Rehman Chowhan", location: "Jogeshwari" },
      { name: "Irfan Ahmed Shaikh", location: "Kurla" },
      { name: "Faisal Shaikh", location: "Madanpura" },
      { name: "Azmat Ahmed Khan", location: "Malad" },
      { name: "Shaikh Anwar", location: "Malvani Unit" },
      { name: "Mahfooz Ahmad Siddiqui", location: "Millat Nagar" },
      { name: "Sayyed Barkat Ali", location: "Mira Road" },
      { name: "Ataullah Khan", location: "Mohammad Ali Road" },
      { name: "Nasir Mohd Choudhary", location: "Nalasopara East" },
      { name: "Azhar Anwar Shaikh", location: "Nallasopara West" },
      { name: "Parvez", location: "Sakinaka" },
      { name: "Zahid Hasan", location: "Santacruz" },
      { name: "Noorullah Khan", location: "Vashi" },
      { name: "Zameerul Hasan", location: "Nerul" },
      { name: "Parvez Chaoudhry", location: "Vikhroli Park Site" },
      { name: "Abubakar Khan", location: "Vikhroli.T.Nagar" },
      { name: "Shaikh Aslam", location: "Vasai" },
    ],
    nuzma: [
      { name: "Shakir Shaikh", location: "Bhandup" },
      { name: "Shaikh Abu Bakar", location: "Goregaon" },
      { name: "Syed Hasan Kamaal Nadvi", location: "Panvel" },
      {
        name: "Mohd Mustaqeem Sahabullah Khan (Karkun)",
        location: "Aazad Nagar Ghatkopar",
      },
    ],
  },

  {
    name: "Nagpur City",
    nazim: "Khwaja Izhar Ahmad",
    umra: [
      { name: "Ashraf Belim", location: "Nagpur Central" },
      { name: "Iftekhar Ahmed", location: "Nagpur (North West)" },
      { name: "Sajid Ahmed", location: "Nagpur (North)" },
      { name: "Azhar Khan", location: "Nagpur (South)" },
      { name: "Khwaja Noorulamin", location: "Nagpur (West)" },
      { name: "Inayat Husain", location: "Dahegaon" },
      { name: "SIRAJUDDIN", location: "Kampti" },
    ],
    nuzma: [],
  },

  {
    name: "Nagpur District",
    nazim: "Rehan Ahmed",
    umra: [],
    nuzma: [
      { name: "Jameel Ahmed", location: "Umred" },
      {
        name: "Abdul Jabbar Abdul Gaffur Shaikh",
        location: "Narkhed",
      },
    ],
  },

  {
    name: "Nanded District",
    nazim: "Abdul Gaffar",
    umra: [
      { name: "Abdullah Khan", location: "Ardhapur" },
      { name: "Muqeet Ahmed", location: "Bhokar" },
      { name: "Ziauddin Irfan", location: "Biloli" },
      { name: "Mohammed Raisuddin", location: "Degloor" },
      { name: "Abrar Ahmed Khan", location: "Nanded" },
    ],
    nuzma: [
      { name: "Janab Tameez Khan Sb", location: "Hadgaon" },
      { name: "Syed Abdul Karim Sb", location: "Manatha" },
      { name: "Dr. Md.Mujeeb", location: "Mudkhed" },
    ],
  },

  {
    name: "Nasik City",
    nazim: "Firoz Ahmed",
    umra: [
      { name: "Shahid Iqbal", location: "Malegaon" },
      { name: "Mushtaque Ahmed Rafiullah", location: "Yeola" },
      { name: "Shaikh Jameel Khatik", location: "Nasik" },
    ],
    nuzma: [
      { name: "Mohammad Zaheer", location: "Manmad" },
    ],
  },

  {
    name: "Osmanabad District",
    nazim: "Maniyar Salim Bashir",
    umra: [
      { name: "Sajiyoddin Shaikh", location: "Osmanabad" },
      { name: "Ismail Moinuddin Shaikh", location: "Naldurg" },
    ],
    nuzma: [
      { name: "Md Arif Lateef Mujawar", location: "Sastoor" },
    ],
  },

  {
    name: "Parbhani City",
    nazim: "Shaker Khan",
    umra: [
      { name: "Mohammed Akbar", location: "Parbhani" },
      { name: "Farooqui Mohd Saleemuddin", location: "Pathri" },
      { name: "Imamuddin Shaikh", location: "Selu" },
      { name: "Najatullah Khan", location: "Manwath" },
      { name: "Ahmed Sidiqui", location: "Jintur" },
    ],
    nuzma: [],
  },

  {
    name: "Pune City",
    nazim: "Tajammul Khan",
    umra: [
      { name: "Shaikh Karimuddin", location: "Pune North" },
      { name: "Shaikh Imtiyaz Ahmed", location: "Pune South" },
      { name: "Muhammad Yusuf Islahi", location: "Akurdi" },
      { name: "Shaikh Imtiyaz Ahmed", location: "Pimpri" },
    ],
    nuzma: [
      { name: "Azeemuddin", location: "Dapoli Circle" },
    ],
  },

  {
    name: "Pune District",
    nazim: "Shaikh Azimuddin",
    umra: [
      { name: "Qaisar Shaikh", location: "Talegaon" },
      { name: "Jawad Husain", location: "Bopodi" },
    ],
    nuzma: [],
  },

  {
    name: "Raigadh City",
    nazim: "Fasihuddin Shaikh",
    umra: [
      { name: "Amanuddin Inamdar", location: "Goregaon" },
      { name: "Bashir Ahmad Hasan Karel", location: "Mangaon" },
      { name: "Wakeeluddin Inamdar", location: "Morba" },
      { name: "Fasihuddin Shaikh", location: "Mahad" },
    ],
    nuzma: [
      { name: "Shakil Ahmed Kadu", location: "Janjira Mrurd" },
      { name: "Khalil Usmani", location: "Shirivardhan" },
      { name: "Mirza Taufdeeq Baig", location: "Tala" },
      {
        name: "Mir Usman Bakhshi Miyan Antole",
        location: "Tilanga",
      },
      { name: "Maulana Imran Falahi", location: "Mahasla" },
      { name: "Moinuddin Khan", location: "Barapada" },
    ],
  },

  {
    name: "Ratnagiri District",
    nazim: "Fasihuddin Shaikh",
    umra: [
      { name: "Shaikh Nasir", location: "AllaPalli" },
      { name: "Saifuddin Aasre", location: "Chiplun" },
      { name: "Liaqat Ali Khan", location: "Khed" },
      { name: "Imtiyaz Ahmed", location: "Ratnagiri" },
    ],
    nuzma: [
      { name: "Drmuazzam Tahvildar", location: "Panderi" },
      {
        name: "Abdur Rauf Yunus Nadgagaonkar",
        location: "Sondeghar",
      },
      { name: "Mushtaque Maniyar", location: "Dapoli" },
      {
        name: "Shaikh Muazzam Abdul Majid",
        location: "Latwan",
      },
      { name: "Qalandar Dabhilkar", location: "Mandangad" },
    ],
  },

  {
    name: "Sangli District",
    nazim: "Ismail Shaikh",
    umra: [
      { name: "Md Salim Book Seller", location: "Miraj" },
    ],
    nuzma: [],
  },

  {
    name: "Sholapur District",
    nazim: "Shaikh Ismail",
    umra: [
      { name: "Shaikh Ismail", location: "Sholapur" },
    ],
    nuzma: [],
  },

  {
    name: "Thane District",
    nazim: "Ausaf Ahmed Falahi",
    umra: [
      { name: "Mohammad Irshad Khan", location: "Ambernath" },
      { name: "Shaheen Kalokhe", location: "Bhiwandi" },
      { name: "Arfa Farid", location: "Kalyan" },
      { name: "Intekhab Alam", location: "Kon Gaon" },
      { name: "Muazzam Asre", location: "Mumbra" },
      { name: "Shagaf Khot", location: "Padgah" },
      { name: "Mohammed Imran Shaikh", location: "Shahpur" },
      { name: "Sabir Baig", location: "Thane" },
    ],
    nuzma: [
      { name: "Qamruddin Amin Ansari", location: "Ulhas Nagar" },
    ],
  },

  {
    name: "Wardha District",
    nazim: "Syed Niyaz Ali",
    umra: [
      { name: "Hakimuddin Quazi", location: "Rasulabad" },
      { name: "Md Jahangir", location: "Wardha" },
    ],
    nuzma: [
      { name: "Ataullah Khan", location: "Pulgaon" },
    ],
  },

  {
    name: "Washim District",
    nazim: "Shaikh Waqar",
    umra: [
      { name: "Shaikh Rizwan", location: "Risod" },
      { name: "Mohd Khaleeq", location: "Washim" },
    ],
    nuzma: [
      { name: "Wasimulhauqe", location: "Washim" },
    ],
  },

  {
    name: "Yavatmal District",
    nazim: "Shaikh Naim",
    umra: [
      { name: "Mohammad Sajid", location: "Chikhalwardha" },
      { name: "Mofiq Ahmed Khan", location: "Gondwadsa" },
      { name: "Abdul Azim", location: "Pandharkawda" },
      { name: "Mirza Naved Beg", location: "Pusad" },
      { name: "Hafiz Abdul Basit", location: "Kopra Phata" },
      { name: "Zaheeruddin", location: "Umarkhed" },
      { name: "Shah Md Arshad Iqbal", location: "Wani" },
      { name: "Sayyed Shahabuddin", location: "Yavatmal" },
      { name: "Mohammed Jameel", location: "Bandi Goshra" },
    ],
    nuzma: [
      { name: "Abdul Hafeez Sahab", location: "Darwah" },
      { name: "Mohd Akram Mohd Hayat", location: "Kopra Buzurg" },
      { name: "Shaikh Harun Sahab", location: "Phulsawangi" },
      { name: "Shaikh Nazim Sahab", location: "Dhanaj Manikwada" },
      { name: "Shaikh Atik Sir", location: "Digras" },
    ],
  },
];

const PersonCards: React.FC<{ people: Person[] }> = ({ people }) => {
  if (people.length === 0) {
    return (
      <div className="empty-group">
        No members listed.
      </div>
    );
  }

  return (
    <div className="people-grid">
      {people.map((person, index) => (
        <article
          className="person-card"
          key={`${person.name}-${person.location}-${index}`}
        >
          <div className="person-info">
            <h4>{person.name}</h4>
            <p>{person.location}</p>
          </div>
        </article>
      ))}
    </div>
  );
};

const LocalLeadership: React.FC = () => {
  return (
    <div className="local-leadership-page">

      {/* =========================================
          HERO
      ========================================= */}

      <section className="local-hero">
        <div className="local-hero-overlay" />

        <div className="local-hero-content">
          <p className="hero-label">Leadership</p>

          <h1>Local Leadership</h1>

          <p className="hero-description">
            Meet the local leadership and organizational representatives
            across Maharashtra.
          </p>
        </div>
      </section>


      {/* =========================================
          MAIN
      ========================================= */}

      <main className="local-main">

        {/* Introduction */}

        <section className="local-intro">

          <p className="local-subheading">
            Organization
          </p>

          <h2>
            Local Leadership
          </h2>

          <p>
            Details of district-level and local leadership across
            Maharashtra.
          </p>

        </section>


        {/* =========================================
            DISTRICTS
        ========================================= */}

        <section className="district-list">

          {districts.map((district, index) => (

            <article
              className="district-card"
              key={district.name}
            >

              {/* District Header */}

              <header className="district-header">

                <div>

                  <div className="district-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <h2>
                    {district.name}
                  </h2>

                </div>

              </header>


              {/* Nazim */}

              <div className="nazim-box">

                <div>
                  <span>
                    Nazim-e-Zila
                  </span>

                  <h3>
                    {district.nazim}
                  </h3>
                </div>

              </div>


              {/* Umra-e-Muqami */}

              <section className="leadership-group">

                <div className="group-heading">

                  <span />

                  <h3>
                    Umra-e-Muqami
                  </h3>

                </div>

                <PersonCards people={district.umra} />

              </section>


              {/* Nuzma */}

              <section className="leadership-group">

                <div className="group-heading">

                  <span />

                  <h3>
                    Nuzma-e-Halqa-e-Karkunan
                  </h3>

                </div>

                <PersonCards people={district.nuzma} />

              </section>

            </article>

          ))}

        </section>

      </main>

    </div>
  );
};

export default LocalLeadership;