import React from "react";
import { Link, useParams } from "react-router-dom";
import PageHero from "../../components/PageHero/PageHero";
import "./ZonalActivityDetail.css";

import zonalActivity1 from "../../assets/ZonalActivities/z1.jpg";
import zonalActivity2 from "../../assets/ZonalActivities/z2.jpg";

interface ActivityData {
  date: string;
  title: string;
  image: string;
  content: React.ReactNode;
}

const activities: Record<string, ActivityData> = {
  "state-teachers-convention-nanded": {
    date: "July 29, 2024",

    title:
      "مرکزی تعلیمی بورڈ مہاراشٹر کی جانب سے ناندیڑ میں ریاستی ٹیچرس کنونشن کا کامیاب انعقاد",

    image: zonalActivity1,

    content: (
      <>
        <p>
          مرکزی تعلیمی بورڈ مہاراشٹر کی جانب سے ناندیڑ میں ریاستی
          ٹیچرس کنونشن کا کامیاب انعقاد کیا گیا۔
        </p>

        <p>
          اس کنونشن کا مقصد اساتذہ کو تعلیمی میدان میں موجودہ چیلنجز،
          مواقع اور بہتر تعلیمی طریقوں سے روشناس کرانا تھا۔
        </p>

        <p>
          پروگرام میں مختلف تعلیمی موضوعات پر گفتگو کی گئی اور اساتذہ
          نے اپنے تجربات اور خیالات کا تبادلہ کیا۔
        </p>

        <p>
          یہ پروگرام اساتذہ کے درمیان تعلیمی تعاون، فکری ترقی اور
          معاشرے میں معیاری تعلیم کے فروغ کے لیے ایک اہم قدم ثابت ہوا۔
        </p>
      </>
    ),
  },

  "gajapur-kolhapur-visit": {
    date: "July 20, 2024",

    title:
      "जमाअत-ए-इस्लामी हिंद महाराष्ट्राच्या शिष्टमंडळाने गजापूर (कोल्हापूर जिल्हा) या दंगलग्रस्त ठिकाणाला भेट दिली..",

    image: zonalActivity2,

    content: (
      <>
        <p>
          जमाअत-ए-इस्लामी हिंद महाराष्ट्राच्या शिष्टमंडळाने कोल्हापूर
          जिल्ह्यातील गजापूर या दंगलग्रस्त भागाला भेट दिली.
        </p>

        <p>
          या भेटीचा उद्देश परिस्थितीचा प्रत्यक्ष आढावा घेणे आणि
          प्रभावित नागरिकांशी संवाद साधणे हा होता.
        </p>

        <p>
          शिष्टमंडळाने स्थानिक नागरिकांच्या समस्या आणि परिस्थिती
          जाणून घेतली तसेच सामाजिक सलोखा आणि शांततेचे महत्त्व अधोरेखित केले.
        </p>

        <p>
          समाजातील विविध घटकांमध्ये विश्वास, सहकार्य आणि शांतता
          वाढविण्यासाठी अशा भेटी महत्त्वपूर्ण ठरतात.
        </p>
      </>
    ),
  },
};

const ZonalActivityDetail: React.FC = () => {
  const { activityId } = useParams<{ activityId: string }>();

  const activity = activityId
    ? activities[activityId]
    : undefined;

  if (!activity) {
    return (
      <div className="zonal-detail-page">

        <PageHero
          title="Activity Not Found"
          label="Zonal Activities"
          breadcrumb="Home / Zonal Activities"
        />

        <main className="zonal-detail-content">
          <div className="zonal-detail-container not-found">

            <h2>Activity Not Found</h2>

            <p>
              The requested zonal activity could not be found.
            </p>

            <Link
              to="/media/zonal-activities"
              className="back-to-zonal"
            >
              ← Back to Zonal Activities
            </Link>

          </div>
        </main>

      </div>
    );
  }

  return (
    <div className="zonal-detail-page">

      <PageHero
        title="Zonal Activity"
        label="Zonal Activities"
        breadcrumb={`Home / Zonal Activities / ${activity.date}`}
      />

      <main className="zonal-detail-content">
        <div className="zonal-detail-container">

          <Link
            to="/media/zonal-activities"
            className="back-to-zonal"
          >
            ← Back to Zonal Activities
          </Link>

          <article className="zonal-detail-article">

            {/* IMAGE */}
            <div className="zonal-detail-image">
              <img
                src={activity.image}
                alt={activity.title}
              />
            </div>

            {/* ARTICLE CONTENT */}
            <div className="zonal-detail-article-content">

              <div className="zonal-detail-meta">
                <span>Zonal Activity</span>

                <span>•</span>

                <span>{activity.date}</span>
              </div>

              <h1>{activity.title}</h1>

              <div className="zonal-detail-divider" />

              <div className="zonal-detail-body">
                {activity.content}
              </div>

            </div>

          </article>

        </div>
      </main>

    </div>
  );
};

export default ZonalActivityDetail;