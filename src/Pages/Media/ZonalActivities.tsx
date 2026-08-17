import React from "react";
import { Link } from "react-router-dom";
import PageHero from "../../components/PageHero/PageHero";
import "./ZonalActivities.css";

import zonalActivity1 from "../../assets/ZonalActivities/z1.jpg";
import zonalActivity2 from "../../assets/ZonalActivities/z2.jpg";

interface ZonalActivity {
  id: string;
  date: string;
  category: string;
  title: string;
  description: string;
  image: string;
}

const zonalActivities: ZonalActivity[] = [
  {
    id: "state-teachers-convention-nanded",
    date: "July 29, 2024",
    category: "Zonal Activity",
    title:
      "مرکزی تعلیمی بورڈ مہاراشٹر کی جانب سے ناندیڑ میں ریاستی ٹیچرس کنونشن کا کامیاب انعقاد",
    description:
      "A successful State Teachers Convention was organised in Nanded by the Central Educational Board Maharashtra.",
    image: zonalActivity1,
  },

  {
    id: "gajapur-kolhapur-visit",
    date: "July 20, 2024",
    category: "Zonal Activity",
    title:
      "जमाअत-ए-इस्लामी हिंद महाराष्ट्राच्या शिष्टमंडळाने गजापूर (कोल्हापूर जिल्हा) या दंगलग्रस्त ठिकाणाला भेट दिली..",
    description:
      "A delegation of Jamaat-e-Islami Hind Maharashtra visited Gajapur in Kolhapur district, an area affected by communal unrest.",
    image: zonalActivity2,
  },
];

const ZonalActivities: React.FC = () => {
  return (
    <div className="zonal-page">

      {/* PAGE HERO */}
      <PageHero
        title="Zonal Activities"

        breadcrumb="Home / Zonal Activities"
      />

      {/* ACTIVITIES */}
      <main className="zonal-content">
        <div className="zonal-container">

          <div className="zonal-activities-grid">

            {zonalActivities.map((activity) => (
              <article
                className="zonal-activity-card"
                key={activity.id}
              >

                {/* IMAGE */}
                <div className="zonal-card-image">
                  <img
                    src={activity.image}
                    alt={activity.title}
                  />
                </div>

                {/* CONTENT */}
                <div className="zonal-card-content">

                  <p className="zonal-card-date">
                    {activity.date}
                  </p>

                  <span className="zonal-card-category">
                    {activity.category}
                  </span>

                  <h3>{activity.title}</h3>

                  <p className="zonal-card-description">
                    {activity.description}
                  </p>

                  <Link
                    to={`/media/zonal-activities/${activity.id}`}
                    className="zonal-read-more"
                  >
                    Read More <span>→</span>
                  </Link>

                </div>

              </article>
            ))}

          </div>

        </div>
      </main>

    </div>
  );
};

export default ZonalActivities;