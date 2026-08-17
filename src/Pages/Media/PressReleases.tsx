import React from "react";
import { Link } from "react-router-dom";

import PageHero from "../../components/PageHero/PageHero";

import pressReleaseImage1 from "../../assets/Press-Release/Press-Release-2-2.jpeg";
import pressReleaseImage2 from "../../assets/Press-Release/Untitled-1-1170x500.jpeg";
import pressReleaseImage3 from "../../assets/Press-Release/society.jpeg";
import pressReleaseImage4 from "../../assets/Press-Release/press1.jpeg";
import pressReleaseImage5 from "../../assets/Press-Release/press2.png";

import "./PressReleases.css";

export interface PressRelease {
  id: number;
  title: string;
  description: string;
  comments: number;
  image?: string;
  content?: string;
}

export const pressReleases: PressRelease[] = [
  {
    id: 1,
    title:
      "JIH, Maharashtra condemns molestation of toddlers in Badlapur",
    description:
      "Mumbai: The President of Jamaat-e-Islami Hind (JIH), Maharashtra Maulana Ilyas Khan Falahi has condemned the molestation of toddlers in Badlapur and called upon society to introspect the reasons behind this growing trend of sexual crimes in the country.",
    comments: 0,
    image: pressReleaseImage1,
    content:
      "Mumbai: The President of Jamaat-e-Islami Hind (JIH), Maharashtra Maulana Ilyas Khan Falahi has condemned the molestation of toddlers in Badlapur and called upon society to introspect the reasons behind this. The organization stated that such acts against innocent children are not only a grave crime but also a serious indictment of the moral and social fabric of society. JIH Maharashtra emphasized that the protection of children is a collective responsibility and cannot be left to chance or apathy.\n\nThe statement stressed that society must seriously examine the roots of this growing crisis and work together to prevent such atrocities in the future. It called for stronger safeguards in schools, neighborhoods and public spaces, alongside a culture of compassion, responsibility and accountability.\n\nJIH Maharashtra urged the government, civil society, educational institutions and community leaders to act decisively to protect children and uphold justice.",
  },

  {
    id: 2,
    title:
      "Maulana Ilyas Khan Falahi of Jamaat-e-Islami Hind (JIH) demands the arrest of Ramgiri Maharaj for his derogatory remarks against Prophet Muhammad",
    description:
      "Mumbai: The President of Jamaat-e-Islami Hind (JIH), Maharashtra, Maulana Ilyas Khan Falahi has demanded the arrest of Ramgiri Maharaj for his derogatory remarks against Prophet Muhammad ﷺ.",
    comments: 0,
    image: pressReleaseImage2,
    content:
      "Mumbai: The President of Jamaat-e-Islami Hind (JIH), Maharashtra, Maulana Ilyas Khan Falahi has demanded the arrest of Ramgiri Maharaj for his derogatory remarks against Prophet Muhammad ﷺ. JIH Maharashtra called the remarks deeply offensive and condemned any attempt to insult the prophethood and the sentiments of Muslims across the country.\n\nThe organization reiterated that freedom of expression cannot be used to undermine religious beliefs or target communities. It expressed hope that the authorities would take prompt and lawful action to prevent the spread of hatred and preserve communal harmony.\n\nJIH Maharashtra also urged society to engage in respectful dialogue and uphold constitutional values.",
  },

  {
    id: 3,
    title:
      "Supreme Court’s decision on hijab is a victory for religious freedom and equality: Sajida Parveen",
    description:
      "Mumbai: Sajida Parveen, Secretary, Women’s Department, Jamaat-e-Islami Hind (JIH), Maharashtra welcomed the decision by the Supreme Court of India to stay the ban imposed on female students wearing hijab or other religious attire in educational institutions.",
    comments: 0,
    image: pressReleaseImage3,
    content:
      "Mumbai: Sajida Parveen, Secretary, Women’s Department, Jamaat-e-Islami Hind (JIH), Maharashtra welcomed the decision by the Supreme Court of India to stay the ban imposed on female students wearing hijab or other religious attire in educational institutions. She described the ruling as a significant step toward protecting the constitutional rights of religious freedom and equality.\n\nParveen emphasized that every citizen has the right to practice faith without fear or discrimination, especially in the sphere of education.\n\nJIH Maharashtra expressed hope that this verdict would promote mutual respect, inclusivity and dignity for all communities.",
  },

  {
    id: 4,
    title:
      "Maulana Ilyas Khan Falahi voices concern over hit-and-run cases, calls society to do collective soul-searching",
    description:
      "Mumbai: The President of Jamaat-e-Islami Hind (JIH), Maharashtra, Maulana Ilyas Khan Falahi has voiced concern over hit-and-run cases, and called for collective soul-searching by society to address the problem.",
    comments: 0,
    image: pressReleaseImage4,
    content:
      "Mumbai: The President of Jamaat-e-Islami Hind (JIH), Maharashtra, Maulana Ilyas Khan Falahi has voiced concern over the increasing number of hit-and-run incidents and called for deeper reflection by society on the underlying causes.\n\nJIH Maharashtra urged citizens, institutions and policymakers to work toward safer roads, stronger accountability and greater awareness of public duty.\n\nThe statement called for stricter enforcement, greater public vigilance and a stronger ethic of compassion and responsibility.",
  },

  {
    id: 5,
    title:
      "जमात-ए-इस्लामी हिंद, महाराष्ट्र, अध्यक्ष – मौलाना इलियास खान फलाही यांचे, अमली पदार्थांच्या सेवनाविरुद्ध सामूहिक कारवाईचे आवाहन",
    description:
      "मुंबई: अंमली पदार्थांचे व्यसन आणि बेकायदेशीर तस्करीविरुद्धच्या आंतरराष्ट्रीय अंमली पदार्थ विरोधी दिनानिमित्त, जमात-ए-इस्लामी हिंद (JIH), महाराष्ट्रचे अध्यक्ष मौलाना इलियास खान फलाही यांनी अमली पदार्थांच्या सेवनाच्या वाढत्या धोक्याचा सामना करण्याचे आवाहन केले.",
    comments: 0,
    image: pressReleaseImage5,
    content:
      "मुंबई: अंमली पदार्थांचे व्यसन आणि बेकायदेशीर तस्करीविरुद्धच्या आंतरराष्ट्रीय अंमली पदार्थ विरोधी दिनानिमित्त, जमात-ए-इस्लामी हिंद (JIH), महाराष्ट्रचे अध्यक्ष मौलाना इलियास खान फलाही यांनी अमली पदार्थांच्या सेवनाच्या वाढत्या धोक्याचा सामना करण्याचे आवाहन केले आहे.\n\nजमात-ए-इस्लामी हिंद महाराष्ट्राने व्यसनमुक्ती, शिक्षण, मानसिक आरोग्य आणि सामाजिक सहभाग यावर भर देत समाजातील तरुण पिढीची सुरक्षितता आणि दिशा सुनिश्चित करण्यासाठी प्रयत्नांची आवश्यकता व्यक्त केली.\n\nतसेच, व्यसनमुक्तीच्या अभियानाला जनतेचा पाठिंबा आणि सामूहिक कृती आवश्यक असल्याचे सांगून, त्यांनी समाजाला शिस्त, संयम आणि सामूहिक जबाबदारीची भावना जोपासण्याचे आवाहन केले.",
  },

  {
    id: 6,
    title:
      "मौलाना इलियास खान फलाही, अध्यक्ष जमात-ए-इस्लामी हिंद, यांचे “महाराष्ट्रच्या मतदारांना आवाहन”",
    description:
      "मुंबई : उद्या 19 एप्रिलपासून सुरू होणाऱ्या लोकसभा निवडणुकीच्या पार्श्वभूमीवर जमात-ए-इस्लामी हिंद महाराष्ट्राचे अध्यक्ष, मौलाना इलियास खान फलाही यांनी राज्यातील मतदारांना आवाहन केले आहे.",
    comments: 0,
    image: pressReleaseImage2,
    content:
      "मुंबई : उद्या 19 एप्रिलपासून सुरू होणाऱ्या लोकसभा निवडणुकीच्या पार्श्वभूमीवर जमात-ए-इस्लामी हिंद महाराष्ट्राचे अध्यक्ष, मौलाना इलियास खान फलाही यांनी राज्यातील मतदारांना आवाहन केले आहे.\n\nत्यांनी मतदारांमध्ये सामाजिक उत्तरदायित्व, न्याय, शांतता आणि लोककल्याणाच्या मूल्यांवर आधारित मतप्रदान करण्याच्या गरजेवर भर दिला.\n\nजमात-ए-इस्लामी हिंद महाराष्ट्राने मतदारांमध्ये देशभक्ती, न्याय, समता आणि सामाजिक सद्भाव यांवर आधारित नागरिकतेच्या सशक्तीकरणाकडे लक्ष वेधले.",
  },

  {
    id: 7,
    title:
      "Maintaining peace and security in the state is the need of the hour: Maulana Ilyas Khan Falahi, President of Jamaat-e-Islami Hind, Maharashtra",
    description:
      "14 March, Mumbai: Maulana Ilyas Khan Falahi, President of Jamaat-e-Islami Hind (JIH), Maharashtra has spelled out the need to maintain peace and security in the state in the holy month.",
    comments: 0,
    image: pressReleaseImage1,
    content:
      "14 March, Mumbai: Maulana Ilyas Khan Falahi, President of Jamaat-e-Islami Hind (JIH), Maharashtra has emphasized the need to maintain peace and security in the state during the holy month.\n\nJIH Maharashtra appealed to people from all communities to uphold restraint, mutual respect and responsible citizenship in order to prevent tensions and maintain public peace.\n\nThe statement reiterated that peace is not only a civic requirement but also a moral responsibility.",
  },
];

const PressReleases: React.FC = () => {
  return (
    <div className="press-release-page">

      {/* PAGE HERO */}
      <PageHero
        title="Press Release"
        breadcrumb="Home / Press Release"
      />

      {/* PRESS RELEASE CONTENT */}
      <main className="press-content">

        <div className="press-list">

          {pressReleases.map((release) => (
            <article className="press-card" key={release.id}>

              {/* IMAGE */}
              <Link
                to={`/media/press-releases/${release.id}`}
                className="press-card-image-link"
              >
                <div className="press-card-image">
                  <img
                    src={release.image}
                    alt={release.title}
                  />
                </div>
              </Link>

              {/* CARD CONTENT */}
              <div className="press-card-content">

                {/* CATEGORY */}
                <div className="press-category">
                  In{" "}
                  <Link
                    to="/media/press-releases"
                    className="press-category-link"
                  >
                    Press Release
                  </Link>
                </div>

                {/* TITLE */}
                <h2 className="press-card-title">
                  <Link
                    to={`/media/press-releases/${release.id}`}
                    className="press-card-title-link"
                  >
                    {release.title}
                  </Link>
                </h2>

                {/* DESCRIPTION */}
                <p className="press-card-description">
                  {release.description} [...]
                </p>

                {/* READ MORE */}
                <div className="press-card-footer">

                  <Link
                    to={`/media/press-releases/${release.id}`}
                    className="read-more-btn"
                  >
                    <span>Read More</span>
                    <span className="read-more-arrow">›</span>
                  </Link>

                </div>

              </div>

            </article>
          ))}

        </div>

      </main>

    </div>
  );
};

export default PressReleases;