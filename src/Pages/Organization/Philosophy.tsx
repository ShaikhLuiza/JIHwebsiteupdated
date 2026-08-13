import React from "react";
import "./Philosophy.css";

const Philosophy: React.FC = () => {
  return (
    <div className="philosophy-page">

      {/* =========================
          PAGE HEADER
      ========================== */}
      <section className="philosophy-hero">
        <div className="philosophy-hero-overlay" />

        <div className="philosophy-hero-content">
          <div>
            <p className="philosophy-hero-label">
              Organization
            </p>

            <h1>Philosophy</h1>

            <p className="philosophy-hero-description">
              Philosophy of Jamaat-e-Islami Hind.
            </p>
          </div>
        </div>
      </section>


      {/* =========================
          MAIN CONTENT
      ========================== */}
      <main className="philosophy-main">

        <article className="philosophy-card">

          <section className="philosophy-section">

            <div className="philosophy-section-heading">
              <p className="philosophy-section-subheading">
                Organization
              </p>

              <h2>Philosophy</h2>
            </div>


            <div className="philosophy-text">

              <ul className="philosophy-list">

                <li>
                  Jamaat-e-Islami Hind (JIH) is a principled organization
                  that draws its philosophy and ideology from Islam with its
                  three fundamental concepts- Oneness and Sovereignty of God,
                  Prophethood and Life After Death.
                </li>

                <li>
                  Belief in One God, is the starting point of Islam. There is
                  only one God who is the creator of the whole universe and
                  Creator and Sustainer of the life in all its forms.
                </li>

                <li>
                  Islam proclaims that human beings are the vicegerents of God
                  on earth, who are duty-bound to worship God and obey His
                  rules and guidance in all walks of life.
                </li>

                <li>
                  God sent His messengers (Prophets) to convey the truth to
                  humankind, who came to different lands in different periods
                  to propagate and practice the message of Islam. Prophet
                  Muhammad ( peace be upon him) is the last in the series of
                  such prophets. He delivered the final message in the form of
                  the Quran, the revealed Word of God. Prophet Muhammad (pbuh)
                  set a practical model of Islam through his life and
                  tradition- Sunnah- which is considered the second authentic
                  source of Islam, after the Holy Quran.
                </li>

                <li>
                  From Oneness of God emanates the concept of the unity of
                  humankind. In the Islamic worldview, all human beings are
                  the descendants of Adam and Eve. None is superior to another
                  by virtue of birth, caste, color, nationality, community or
                  language. Human dignity lies only in piety, good manners, and
                  obedience to One God.
                </li>

                <li>
                  The message of Islam is universal. It belongs to the entire
                  humanity, not to any particular community. Muslim is the
                  word used to call anyone and everyone who submits
                  himself/herself to the will of God and follows the divine
                  path of Islam.
                </li>

                <li>
                  Islam is nothing but the path shown by Allah through his
                  prophets. It presents a balanced and comprehensive view of
                  life and encompasses all areas of life and combines the
                  spiritual and the material. Human beings should follow this
                  path in all area of their individual and collective lives.
                </li>

                <li>
                  In the Islamic view, life does not end in this passing world.
                  Human beings will see the ultimate results of their actions
                  in the Hereafter. Men and women have the freedom to choose
                  between good and evil. Those who believe in One God and
                  order their lives in conformity with the Divine Guidance
                  will achieve real success in this world and the hereafter.
                </li>

                <li>
                  God has given free will to every human being and through this
                  He tests the human being. So there is no compulsion, or
                  coercion in the matter of faith and belief. Those who opt for
                  evil and disbelief will face punishment by God.
                </li>

                <li>
                  Islam lays immense value on human life and existence.
                  According to the Quran, killing a human being wrongly and
                  intentionally is equal to killing all human beings.
                </li>

                <li>
                  Embodying the values of Islam, JIH strives to convey the
                  message of Islam to the Indian community through peaceful
                  means.
                </li>

                <li>
                  There is a wide gap between the teachings of Islam and the
                  practices of the existing Muslim communities. JIH strives to
                  build a Muslim society that is a living embodiment of the
                  beliefs and values of Islam.
                </li>

                <li>
                  JIH believes in peace, tolerance, and communal amity and
                  stands against violence, hatred, and communalism.
                </li>

                <li>
                  JIH works for social justice and stands with the oppressed
                  and disadvantaged sections of Indian society.
                </li>

                <li>
                  The JIH firmly believes that the role of women is equally
                  important in the making of an ideal society. Towards this
                  belief, the JIH takes the initiative to involve common women
                  in its programmes and works to restore their rights and
                  status, which Islam advocates. Prophet Muḥammad (PBUH) has
                  declared that seeking knowledge is a religious duty binding
                  upon every Muslim man and woman.
                </li>

                <li>
                  JIH discourages gender injustice and anti-women practices
                  prevailing in the present society like woman abuse, sexual
                  crimes and harassment, dowry, domestic violence, depriving
                  them of inheritance rights, et cetera.
                </li>

              </ul>

            </div>

          </section>


         

        </article>

      </main>

    </div>
  );
};

export default Philosophy;