import React, { useState } from "react";
import "./Constitution.css";

interface ConstitutionPart {
  id: string;
  title: string;
  content: React.ReactNode;
}

const constitutionParts: ConstitutionPart[] = [
  {
    id: "part-1",
    title: "Constitution Part-1",
    content: (
      <>
        <section className="constitution-article">
          <h3>Name</h3>

          <p>
            <strong>Article 1:</strong> The name of this Jamaat shall be
            “THE JAMAAT-E-ISLAMI HIND”, and this constitution shall be called
            “THE CONSTITUTION OF THE JAMAAT-E-ISLAMI HIND”.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Date of Enforcement</h3>

          <p>
            <strong>Article 2:</strong> This constitution shall come into force
            on the First of Ramadan-ul-Mubarak, 1375 AH, corresponding to the
            thirteenth of April 1956 AD.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Creed</h3>

          <p>
            <strong>Article 3:</strong> The basic creed of the Jamaat-e-Islami
            Hind is “La Ilaha Illallahu Muhammadur Rasulullah”, i.e. the Divine
            Being is solely Allah, there being no god except Him, and that
            Muhammad (Allah’s blessings and peace be on him!) is Allah’s
            messenger.
          </p>

          <h4>Explanation</h4>

          <p>
            The meaning of the first part of this creed — i.e., the exalted
            Allah being the only God and no one else being a god — is that the
            very same Allah is the Rightful Deity and Law-giving Sovereign of
            all human beings Who is the Creator, the Sustainer, the Controller,
            the Lord of us all and of the entire universe as well as the
            Sovereign and the Author of all the creations.
          </p>

          <p>
            He alone is deserving of worship and He alone is the Rightful One
            to Whom obedience and allegiance are due, and no one in any of
            these capacities is His associate.
          </p>

          <h4>Knowing and acknowledging this reality it becomes imperative that man –</h4>

          <ol>
            <li>
              should not regard anyone except Allah as his patron, fulfiller of
              desires, provider of needs, remover of difficulties, redresser of
              grievances, protector and helper, for, in reality no one else has
              power at all in his own right;
            </li>

            <li>
              should not reckon anyone except Allah as benefactor or injurer,
              nor fear any one, nor stand in awe of anyone, nor put his trust in
              anyone, nor pin his hopes on anyone, for the master of all
              authority is, in reality Allah alone;
            </li>

            <li>
              should not worship any one except Allah, nor offer oblations to
              anyone, nor bow (in reverence) before any one; in a word, should
              not deal with anyone in the manner in which polytheists have been
              acting towards their gods, for Allah alone deserves to be
              worshipped;
            </li>

            <li>
              should not supplicate anyone except Allah, nor seek refuge in
              anyone, nor invoke anyone for assistance, nor even consider
              anyone so powerful and meddlesome in Divine dispensation that
              Divine decree could be averted through his intercession, for in
              the Kingdom of God all are really helpless subjects, be they
              angels, Prophets or saints;
            </li>

            <li>
              should not recognize anyone except Allah as lord of the
              Dominions and Supreme Authority, nor acknowledge anyone competent
              to command and forbid on his own authority, nor own anyone as
              being in his own right a permanent and absolute law-giver and
              law-maker; and should refuse to acknowledge as valid all those
              allegiances which are not subservient to the allegiance of the
              One Allah and His Law, for Allah is the only legitimate Lord of
              His domain and the only lawful Sovereign of His creation.
            </li>
          </ol>

          <h4>
            Furthermore, by subscribing to this Creed it also becomes
            imperative that man –
          </h4>

          <ol>
            <li>
              should renounce his self-will, give up the servitude of lusts and
              base urges and live as a servant merely of Allah Whom he has
              acknowledged as his One God;
            </li>

            <li>
              should not regard himself as the absolute owner of anything, but
              should regard everything, even his very existence, his bodily
              organs, his mental and physical faculties, as emanating from
              Allah and endowed as a trust by Him;
            </li>

            <li>
              should consider himself responsible and accountable to Allah; and,
              in respect of the use of his faculties, his dealings and the
              utilization of resources, should ever keep in view the fact that
              on the Day of Judgment he has to render account of all these
              things to the Exalted Allah and has to receive reward or
              punishment for his deeds;
            </li>

            <li>
              should make the approval of Allah the sole criterion of his likes
              and the disapproval of Allah the criterion of his dislikes;
            </li>

            <li>
              should make the seeking of the pleasure of, and closeness to, the
              Exalted Allah the sole object of all his exertions and endeavours
              and the pivot of his entire existence;
            </li>

            <li>
              should accept in the spheres of moral behaviour and conduct in
              social and civic spheres, in economics and politics — in a word,
              in every sphere of life — only Allah’s guidance as ‘the Guidance’
              and acknowledge only that code as ‘The Code’ which is laid down
              by Allah or which is in consonance with His Command and Guidance,
              and should reject all that which goes against His Shariat (Law).
            </li>
          </ol>

          <p>
            The meaning of the second part of this Creed — i.e., Muhammad
            (Allah’s blessings and peace be on him!) is the Messenger of Allah
            — is that the last Prophet, through whom authentic Guidance and
            complete Code of Life to be followed till the Last Day was sent
            from the Rightful Deity and Sovereign of the Universe for all human
            beings inhabiting the face of the earth and who had been
            commissioned to act in accordance with this Guidance and Code and
            present a complete model, is Hazrat Muhammad (Allah’s blessings and
            peace be on him!).
          </p>

          <h4>Knowing and recognizing this reality, it becomes imperative that one –</h4>

          <ol>
            <li>
              should accept without demur every teaching and every guidance
              that is proved to emanate from Muhammad (Allah’s blessings and
              peace be on him!);
            </li>

            <li>
              only this much should suffice to urge a man to do a certain thing
              and to make him desist from anything, that the command to do that
              thing or its prohibition is confirmed by God’s Messenger (Allah’s
              blessings and peace be on him!); no other reasoning should be the
              basis of his obedience;
            </li>

            <li>
              should not acknowledge the permanent and absolute leadership and
              guidance of anyone excepting God’s Messenger; the act of
              following others should be subject to its conforming with Allah’s
              Book and the Sunna of Allah’s messenger and not independent of
              these;
            </li>

            <li>
              should take the Book of God and Sunna of His Messenger alone as
              the real sanction and authority and the ultimate source to fall
              back upon in every matter of his life; should adopt an idea,
              belief or method which is in accordance with the Book and the
              Sunna and should give up that which is against them;
            </li>

            <li>
              should eradicate from his heart all prejudices current in
              pre-Islamic days, whether they have anything to do with his person
              and family, or tribe and race, or nation and country, or community
              and Jamaat;
            </li>

            <li>
              should hold no human being, except the messenger of God, as the
              criterion of right and wrong, nor regard anyone above criticism,
              nor be under mental servitude of anyone, but assess and judge
              everyone according to the same perfect criterion framed by God and
              place a person only in that category in which he fits in the light
              of that criterion.
            </li>
          </ol>

          <div className="constitution-note">
            <p>
              <strong>1.</strong> “Allah’s Book” and “the Book” signify the
              Quran.
            </p>
            <p>
              <strong>2.</strong> “Sunna” means the sayings, precepts and
              practices of the Prophet.
            </p>
          </div>
        </section>

        <section className="constitution-article">
          <h3>Objective</h3>

          <p>
            <strong>Article 4:</strong> The objective of the Jamaat-e-Islami
            Hind is Iqaamat-e-Deen, the real motive of which is solely the
            achievement of divine pleasure and success in the Hereafter.
          </p>

          <h4>Explanation</h4>

          <p>
            The word “Deen” in the term “Iqaamat-e-Deen” means that true Deen
            which Allah, the Lord of the worlds, had been sending through all
            His prophets in different ages and different lands and which He
            revealed in its final and perfect form for the guidance of all men,
            through His Last Prophet, Hazrat Muhammad (Allah’s blessings and
            peace be on him!), and which is now in the world the only authentic,
            pristine Deen and the only one which is acceptable to Allah, the
            name of which is Islam.
          </p>

          <p>
            This Deen encompasses the exterior and the interior of man as well
            as all individual and collective aspects of his life. There is not
            even a single aspect of human life ranging from beliefs, rituals
            and morals to economic, social and political aspects which may be
            beyond its pale.
          </p>

          <p>
            Just as this Deen ensures Divine pleasure and success in the
            Hereafter, it is also the best system of life for the proper
            solution of all worldly problems, and righteous and progressive
            reconstruction of individual and social life is possible only
            through its establishment.
          </p>

          <p>
            Iqaamat of this Deen means that it, in its entirety and without
            exercising any discrimination or division, should be sincerely
            followed and followed single-mindedly. It should be so enforced and
            given effect to in all aspects of human life, individual as well as
            corporate, that the development of the individual, the
            reconstruction of society and the formation of State should all
            conform to this very Deen.
          </p>

          <p>
            The ideal and the best practical example of the Iqaamat of this Deen
            is that which was set up by Hazrat Muhammad (Allah’s blessings and
            peace be on him!) and the rightly-guided Caliphs (may the Exalted
            Allah be pleased with them all!).
          </p>
        </section>

        <section className="constitution-article">
          <h3>Methodology</h3>

          <p>
            <strong>Article 5:</strong> For the attainment of its objective the
            methodology of the Jamaat-e-Islami Hind shall be as follows:
          </p>

          <p>
            The Quran and the Sunna shall form the basis of all the Jamaat’s
            activities. All other things shall be kept in view secondarily, and
            only to the extent to which these could be accommodated in
            accordance with the Quran and the Sunna.
          </p>

          <p>
            In all its actions the Jamaat shall be bound by moral limits and
            shall never adopt such means or ways which are against truth and
            honesty or through which may come about communal hatred, class
            struggle and Fasaad fil arz.
          </p>

          <p>
            For the achievement of its Objective the Jamaat shall adopt
            constructive and peaceful methods; that is, it shall reform the
            mental outlook, character and conduct through propagation (of
            Islam), instruction and dissemination of Islamic ideas, and thus
            shall train public opinion in order to bring about the desired
            righteous revolution in the social life of the country.
          </p>

          <div className="constitution-note">
            <p>
              <strong>1.</strong> Fasaad fil arz signifies social chaos,
              discord, anarchy, corruption and mischief in the land.
            </p>
          </div>
        </section>
      </>
    ),
  },

  {
    id: "part-2",
    title: "Constitution Part-2",
    content: (
      <>
        <section className="constitution-article">
          <h3>Conditions</h3>

          <p>
            <strong>Article 6:</strong> Every citizen of the Indian Union,
            whether male or female, and irrespective of the community or race
            to which he/she belongs, is eligible to the membership of the
            Jamaat-e-Islami Hind, provided that he/she –
          </p>

          <ol>
            <li>
              Bears witness, after understanding the Creed, La Ilaha
              Illallahu Muhammadur Rasulullah, with its Explanation mentioned
              in Article 3, that the same is his/her Creed;
            </li>

            <li>
              Affirms, after understanding the objective with its Explanation
              mentioned in Article 4, that the same is his/her Objective;
            </li>

            <li>
              Affirms to abide by the Methodology of the Jamaat mentioned in
              Article 5;
            </li>

            <li>
              Pledges, after understanding the Constitution of the Jamaat, that
              he/she shall abide by the Constitution and, in conformity
              therewith, shall abide by the Jamaat’s discipline.
            </li>
          </ol>
        </section>

        <section className="constitution-article">
          <h3>Admission</h3>

          <p>
            <strong>Article 7:</strong> In case of fulfillment of the
            conditions of membership recorded in Article 6, a person shall be
            deemed to be a member of the Jamaat when the Amir-e-Jamaat approves
            his or her application for membership.
          </p>

          <div className="constitution-note">
            <p>
              <strong>1.</strong> There is no English equivalent for this term.
              As regards his status see Article 22.
            </p>
          </div>
        </section>

        <section className="constitution-article">
          <h3>Responsibilities</h3>

          <p>
            <strong>Article 8:</strong> It shall be incumbent on every member
            that he or she should –
          </p>

          <ol>
            <li>
              Discharge all obligations (towards God and men), prescribed by
              Deen, in conformity with the rules of the Shariat (Divine Law);
            </li>

            <li>
              Abstain from major sins and if, over-powered by momentary
              impulse, he/she commits some major sin then he/she should repent
              it;
            </li>

            <li>
              Completely renounce, unmindful of the extent of loss involved,
              such means of livelihood, if any, that may be defined as flagrant
              violations of divine injunctions; and if only a part of his/her
              earning accrue from such means, he/she should purge it of the
              same;
            </li>

            <li>
              Give up, if he/she has in possession any wealth or property
              acquired through a prohibited, unlawful or illegal method;
            </li>

            <li>
              If in his/her wealth or property is included some usurped from a
              rightful person, then he/she should restore it to him;
            </li>

            <li>
              Relinquish any key-post which he/she holds under an ungodly
              governmental system, or the membership of its legislature or a
              judicial office under its judicial system;
            </li>

            <li>
              Fulfill the requirement of Article 6 to the best of his/her
              capacity;
            </li>

            <li>
              Invite mankind, according to his or her capability and capacity,
              to the Creed and Objective which have been explained in Article 3
              and 4, and urge those who accept this Creed and Objective to
              strive collectively for Iqaamat-e-Deen.
            </li>
          </ol>

          <div className="constitution-note">
            <p>
              <strong>1.</strong> That is, Kabaair.
            </p>
            <p>
              <strong>2.</strong> That is, Masiat-e-Fahesha.
            </p>
            <p>
              <strong>3.</strong> That is, Haraam i.e. unlawful in Shariat.
            </p>
          </div>
        </section>

        <section className="constitution-article">
          <h3>Desirable Norm</h3>

          <p>
            <strong>Article 9:</strong> Every member of the Jamaat shall have
            to endeavour that he/she should –
          </p>

          <ol>
            <li>
              Become aware of the difference between Islam and Jaahiliyat
              (un-Islam) and be acquainted with the limits of Allah (imposed to
              guide man aright in his daily activities);
            </li>

            <li>
              Strengthen his relationship with Allah, as best as he can; and to
              that end give himself to non-obligatory prayers, remembrance of
              Allah, and recitation of the holy Quran, besides and in addition
              to, the performance of obligatory acts of worship;
            </li>

            <li>
              Recast his outlook, thought and action, in accordance with Divine
              guidance; change the aim of his life, his preferences, and the
              scale of values and the focus of his loyalties and bring them all
              into harmony with Divine pleasure;
            </li>

            <li>
              Purge his life of such customs and traditions of Jaahiliyat, as
              conflict with the injunctions of the Shariat;
            </li>

            <li>
              Purify his heart of all those prejudices and interests, and his
              life of those pursuits, disputes and polemics, which are based on
              egoism or worldliness and which have no importance in the Deen;
            </li>

            <li>
              Sever contacts of affection and friendship, but not the general
              human relations, with transgressors as well as iniquitous and
              God-neglecting people and should establish contact and connection
              with righteous and God-fearing people;
            </li>

            <li>
              In case of being part of any ungodly governmental system or being
              instrumental in giving effect to its laws, should readily part
              with that means of sustenance;
            </li>

            <li>
              Not go to un-Islamic law-courts for settlement of matters except
              under compelling necessity;
            </li>

            <li>
              Base all his dealings on truthfulness, justice, fear of God and
              unimpaired rightfulness;
            </li>

            <li>
              Concentrate his labours and endeavours on the objective of
              Iqaamat-e-Deen and, barring the real needs of his life, should
              dissociate himself from all those activities which may not be
              leading towards that Objective.
            </li>
          </ol>

          <div className="constitution-note">
            <p>
              <strong>1.</strong> That is, Nawaafil.
            </p>
            <p>
              <strong>2.</strong> That is, Azkaar.
            </p>
          </div>
        </section>
      </>
    ),
  },

  {
    id: "part-3",
    title: "Constitution Part-3",
    content: (
      <>
        <section className="constitution-article">
          <h3>The Jamaat Structure</h3>

          <p>
            <strong>Article 10:</strong> The mode of functioning of the
            Jamaat-e-Islami Hind shall be consultative. Organizationally it
            shall comprise the Central, the Zonal and Local units. Besides, the
            Amir-e-Jamaat may set up, if so required, additional regional
            units.
          </p>
        </section>

        <section className="constitution-article">
          <h3>The Central Unit</h3>

          <p>
            <strong>Article 11:</strong> The Central Unit shall comprise the
            following:
          </p>

          <ol>
            <li>The Council of Representatives</li>
            <li>The Amir-e-Jamaat</li>
            <li>The Central Advisory Council</li>
            <li>The Secretary-General</li>
          </ol>
        </section>

        <section className="constitution-article">
          <h3>The Council Of Representatives</h3>

          <p>
            <strong>Article 12:</strong> There shall be a Council of
            Representatives of the Jamaat. The Council shall consist of
            representatives elected by the members of the Jamaat, and the
            Amir-e-Jamaat and the Secretary-General.
          </p>

          <p>
            <strong>Article 13:</strong> The members of the Council of
            Representatives shall be elected in the following manner:
          </p>

          <p>
            In the first instance all the members of the Jamaat shall elect
            from among themselves, fifteen members of the Council. Then one or
            more members from each Zonal Units and areas under the Central Unit,
            as determined by the Central Advisory Council from time to time
            keeping in view the total number of the members of the Jamaat and
            the number of female members therein in each Zonal Unit and in area
            under the Central Unit, shall be elected.
          </p>

          <p>
            <strong>Article 14:</strong>
          </p>

          <div className="sub-clause">
            <p>
              <strong>(a)</strong> Holding the office of the Amir or
              Secretary-General shall be no bar for the person holding that
              office at the time of election, to be elected to the Council of
              Representatives.
            </p>

            <p>
              <strong>(b)</strong> Any shortfall in the number of members of the
              council, caused because of the (then) Amir-e-Jamaat or the
              Secretary-General getting elected to it, shall be no bar to the
              election of the Amir or of the Central Advisory Council during
              the period intervening the election of the new Amir or the
              appointment of the new Secretary-General.
            </p>
          </div>
        </section>

        <section className="constitution-article">
          <h3>Requisite Qualifications For Membership</h3>

          <p>
            <strong>Article 15:</strong> The following qualities shall be kept
            in view in electing a person for membership of the Council of
            Representatives:
          </p>

          <ol>
            <li>
              He should be neither an aspirant for, nor desirous of, the
              membership of the Council of Representatives or of any other
              office under the Jamaat;
            </li>

            <li>
              He should be, on the whole, superior to other Jamaat members in
              his electoral constituency in respect of the understanding of
              Deen, piety, trustworthiness, sagacity, soundness of opinion,
              understanding of issues, familiarity with the temperament of the
              Islamic movement and devotion thereto, abidance by the Jamaat
              Constitution and also steadfastness in the way of God.
            </li>
          </ol>
        </section>

        <section className="constitution-article">
          <h3>Term</h3>

          <p>
            <strong>Article 16:</strong>
          </p>

          <p>
            <strong>(a)</strong> The term of the Council of Representatives
            shall be four years.
          </p>

          <p>
            <strong>(b)</strong> Elections to a new Council of Representatives
            shall, ordinarily, be held before the term of the existing one
            expires. When and if it be not possible, due to some compelling
            reasons, to hold the election before the expiry of the four-year
            term, the existing Council shall continue to function till the new
            one is elected.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Powers</h3>

          <p>
            <strong>Article 17:</strong> The powers of the Council of
            Representatives shall be as follows:
          </p>

          <ol type="i">
            <li>Election and removal of the Amir-e-Jamaat;</li>
            <li>Decision on the resignation of the Amir-e-Jamaat;</li>
            <li>
              Electing the Central Advisory Council, its dissolution and
              electing or expelling its members;
            </li>
            <li>
              To decide on matters of disagreement between the Amir-e-Jamaat
              and the Central Advisory Council;
            </li>
            <li>
              Consideration of, and decision on, the recommendations of the
              Central Advisory Council and the proposals of the members of the
              Council of Representatives or the Amir-e-Jamaat, concerning
              amendments to the Constitution;
            </li>
            <li>
              Appraisal of the activities of the Jamaat during the preceding
              four-year term in the light of the term-wise programme.
            </li>
          </ol>
        </section>

        <section className="constitution-article">
          <h3>Meetings</h3>

          <p>
            <strong>Article 18:</strong>
          </p>

          <div className="sub-clause">
            <p>
              <strong>(a)</strong> The Council of Representatives shall meet,
              ordinarily, within a maximum period of one month from the
              commencement of its term of office, its second meeting will be
              held one month prior to the middle of the Council or within three
              months, at the maximum, thereafter.
            </p>

            <p>
              <strong>(b)</strong> An extraordinary meeting of the Council may
              be summoned whenever required.
            </p>

            <p>
              <strong>(c)</strong> In case a written requisition is made by any
              of the ten members of the Council of Representatives to summon
              an extraordinary meeting of the Council, to consider an issue
              pertaining to the powers of the Council, it would be referred to
              each member of the Council and if majority of the members favour
              the summoning of such meeting, the same shall necessarily be
              summoned within two months thereafter.
            </p>

            <p>
              <strong>(d)</strong> The Amir-e-Jamaat and the Secretary-General
              shall, when the Council is in session, be its President and
              Secretary respectively. When, however, an issue concerning the
              Amir-e-Jamaat himself is under consideration, the Council shall
              elect, in his place, a temporary President from amongst its
              members.
            </p>
          </div>
        </section>

        <section className="constitution-article">
          <h3>Quorum</h3>

          <p>
            <strong>Article 19:</strong> The quorum of the Council of
            Representatives shall consist of 60 per cent of its total members;
            but if a certain meeting may have to be postponed for want of
            quorum, there shall be no quorum for the next meeting.
          </p>

          <p>
            <strong>Explanation:</strong> If in a certain matter some members
            of the Council be not entitled to vote in accordance with Article
            21 then, excepting such persons, the quorum shall consist of 60 per
            cent of the remaining members.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Mode of Decision</h3>

          <p>
            <strong>Article 20:</strong> Efforts shall be made to arrive at
            unanimous decisions in the Council of Representatives. Failing
            that, decisions shall be taken on the basis of majority of votes.
            When and if, opinions be equally divided on a certain issue, then
            decisions shall go in favour of opinions supported by the
            President.
          </p>

          <p>
            <strong>Article 21:</strong> If the Council be considering a matter
            concerning the removal of a certain member of the Central Advisory
            Council, or of the Central Advisory Council itself or of the
            Amir-e-Jamaat, or the resignation of the Amir-e-Jamaat, then the
            person or persons concerned shall not be entitled to vote.
          </p>
        </section>

        <section className="constitution-article">
          <h3>The Amir-e-Jamaat</h3>

          <h4>Status</h4>

          <p>
            <strong>Article 22:</strong> There shall be an Amir of the
            Jamaat-e-Islami Hind, whose status shall not be that of Amirul
            Momineen, in the recognized sense of the term, but his status shall
            be only that of the leader of this Jamaat. Members of the Jamaat
            shall be bound to obey him in Maaroof. The Jamaat shall not invite
            the people towards the personality or the office of the Amir, but
            it shall call people towards its Creed and Objective.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Requisite Qualifications for the Office of the Amir</h3>

          <p>
            <strong>Article 23:</strong> The following qualities shall be kept
            in view in the election of the Amir-e-Jamaat:
          </p>

          <ol type="i">
            <li>
              He should be neither an aspirant for, nor desirous of, the office
              of the Amir or any other office within the Jamaat.
            </li>

            <li>
              He should be, on the whole, the best of all in the Jamaat in
              respect of the knowledge of the Quran and the Sunna, piety,
              sagacity and soundness of opinion, resolve and determination,
              understanding of affairs and power of decision, gentleness and
              forbearance, familiarity with the temperament of the Islamic
              movement and devotion thereto, abidance by the Jamaat
              Constitution, steadfastness in the way of God and the ability to
              discharge responsibilities the office entails.
            </li>
          </ol>
        </section>

        <section className="constitution-article">
          <h3>Election</h3>

          <p>
            <strong>Article 24:</strong>
          </p>

          <div className="sub-clause">
            <p>
              <strong>(a)</strong> The Council of Representatives shall elect
              the Amir-e-Jamaat.
            </p>

            <p>
              <strong>(b)</strong> The election for the office of the Amir
              shall, in normal circumstances, be necessarily held in a meeting
              of the Council of Representatives. To get elected to the office
              of the Amir, the person concerned should necessarily secure more
              than 50 per cent votes of the members present and voting.
            </p>

            <p>
              <strong>(c)</strong> The Council of Representatives shall hold
              new election for the office of the Amir within a maximum period
              of one month from the commencement of its term.
            </p>

            <p>
              <strong>(d)</strong> The same person may be elected repeatedly
              for the office of the Amir.
            </p>
          </div>
        </section>

        <section className="constitution-article">
          <h3>Term of Office</h3>

          <p>
            <strong>Article 27:</strong> An Amir-e-Jamaat shall hold office
            till such time as the new Amir takes over charge of the office in
            accordance with Article 24 (a) and (b), or Article 25.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Duties and Powers</h3>

          <p>
            <strong>Article 28:</strong> Duties and powers of the Amir-e-Jamaat
            shall be as follows:
          </p>

          <ol>
            <li>
              The ultimate responsibility with regard to disciplining and
              guiding the movement shall be that of the Amir-e-Jamaat.
            </li>

            <li>
              In order to accomplish the task related to dawah and tarbiyah,
              the Amir-e-Jamaat may, in consultation with the Central Advisory
              Council, appoint Naib Amir/s also.
            </li>

            <li>
              The Amir-e-Jamaat shall, in consultation with the Central
              Advisory Council, formulate the policy of the Jamaat and decide
              such important issues as may have an appreciable impact on the
              policy or discipline of the Jamaat.
            </li>

            <li>
              It shall be imperative for the Amir-e-Jamaat that he should:
              <ol type="i">
                <li>
                  keep obedience and loyalty to Allah and His Messenger above
                  everything else;
                </li>
                <li>
                  regard his foremost duty to serve, whole-heartedly, the cause
                  and the objects of the Jamaat;
                </li>
                <li>
                  give preference to the interests of the Jamaat and the
                  responsibilities of his office over and above his own self
                  and his personal interests;
                </li>
                <li>
                  always adjudicate among members of the Jamaat with justice and
                  integrity;
                </li>
                <li>
                  accord full protection to the assets of the Jamaat placed
                  under his charge;
                </li>
                <li>
                  abide by the Jamaat’s Constitution himself and strive his best
                  to run the Jamaat in accordance with the same.
                </li>
              </ol>
            </li>
          </ol>
        </section>

        <section className="constitution-article">
          <h3>Central Advisory Council</h3>

          <h4>Status</h4>

          <p>
            <strong>Article 29:</strong> To aid and advise the Amir-e-Jamaat,
            there shall be a Central Advisory Council, which the Amir-e-Jamaat
            shall consult on all such important matters as are likely to have a
            considerable impact on Jamaat’s policy and/or discipline.
          </p>

          <h4>Composition</h4>

          <p>
            <strong>Article 30:</strong> The total number of members of this
            Council shall be 19 out of which the Council of Representatives
            shall elect 18 from amongst itself and the 19th member shall be the
            Secretary-General ex-officio.
          </p>

          <p>
            <strong>Article 31:</strong> Election to the Central Advisory
            Council shall be held within a period not exceeding two months from
            the commencement of the term of office of the new Council of
            Representatives.
          </p>

          <h4>Requisite Qualifications for Membership</h4>

          <p>
            <strong>Article 32:</strong> The following qualities shall be kept
            in view in electing anyone for the membership of the Central
            Advisory Council:
          </p>

          <ol>
            <li>
              He should be neither an aspirant for, nor desirous of, the
              membership of the Central Advisory Council or any other office
              under the Jamaat.
            </li>

            <li>
              He should be, on the whole, superior to other members of the
              Council of Representatives in respect of understanding of the
              Deen, piety, trustworthiness, sagacity, soundness of opinion,
              understanding of affairs, familiarity with the temperament of the
              Islamic movement and devotion thereto, abidance by the Jamaat
              Constitution and steadfastness in the way of God.
            </li>
          </ol>
        </section>

        <section className="constitution-article">
          <h3>Term</h3>

          <p>
            <strong>Article 33:</strong> The Advisory Council shall remain in
            office so long as a new Advisory Council is not constituted in
            accordance with Article 30 and 31.
          </p>

          <p>
            <strong>Article 34:</strong> If a seat in the Central Advisory
            Council falls vacant temporarily, it shall be filled according to
            rules and this election shall be temporary.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Meetings</h3>

          <p>
            <strong>Article 35:</strong>
          </p>

          <ol type="a">
            <li>
              The Central Advisory Council shall ordinarily meet once a year,
              and the intervening period between two meetings shall in no case
              be more than 15 months.
            </li>

            <li>
              The Amir-e-Jamaat may summon an extraordinary meeting of the
              Central Advisory Council at any time.
            </li>

            <li>
              If five members of the Central Advisory Council make a written
              requisition to the Amir-e-Jamaat for summoning a meeting of the
              Council, an extraordinary meeting of the Central Advisory Council
              shall be summoned at the earliest.
            </li>

            <li>
              At the time of the meeting the Amir-e-Jamaat and Secretary-General
              shall respectively be the President and the Secretary of the
              Council.
            </li>
          </ol>
        </section>

        <section className="constitution-article">
          <h3>Quorum and Proceedings</h3>

          <p>
            <strong>Article 36:</strong> The quorum of the Central Advisory
            Council shall consist of 10 members; but if a meeting may have to
            be adjourned for want of quorum, there shall be no quorum for the
            next meeting.
          </p>

          <p>
            <strong>Article 37:</strong> In every ordinary meeting of the
            Central Advisory Council the following matters shall be presented
            for consideration:
          </p>

          <ol type="i">
            <li>Annual report of the Jamaat.</li>
            <li>
              The report of the income and expenditure of the Central treasury
              in the light of the previous year’s budget to which shall also be
              attached the Auditor’s Report.
            </li>
            <li>Budget for the ensuing year.</li>
            <li>Programme of the Jamaat for the future, if necessary.</li>
            <li>
              Proposals by the Amir-e-Jamaat or any member of the Central
              Advisory Council, in respect of the policy, the programme, the
              discipline or other matters concerning the Jamaat.
            </li>
          </ol>

          <p>
            <strong>Article 38:</strong> Recommendations or proposals, if any,
            regarding the constitution of the Jamaat shall be formulated in a
            meeting of the Central Advisory Council to be placed before the
            Council of Representatives.
          </p>

          <p>
            <strong>Article 39:</strong> Efforts shall be made to arrive at
            unanimous decisions in the Central Advisory Council. If there be no
            unanimity on any issue, the decision shall be taken according to
            the provisions of the Constitution.
          </p>

          <p>
            <strong>Article 40:</strong> If the Amir-e-Jamaat deems it
            necessary, he may invite non-members also to attend the meeting of
            the Central Advisory Council but they shall have no right to vote.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Secretary General</h3>

          <h4>Appointment</h4>

          <p>
            <strong>Article 41:</strong> There shall be a Secretary-General of
            the Jamaat-e-Islami Hind, whose appointment shall be made by the
            Amir-e-Jamaat. In respect of this appointment the Amir-e-Jamaat
            shall keep in mind the opinion of the members of the Central
            Advisory Council also.
          </p>

          <h4>Qualifications</h4>

          <p>
            <strong>Article 42:</strong> The following qualities shall be kept
            in view in the appointment of the Secretary-General:
          </p>

          <ol>
            <li>
              He should be neither an aspirant for, nor desirous of, the office
              of the Secretary-General or any other office in the Jamaat.
            </li>

            <li>
              He should be superior to the generality of Jamaat members in
              respect of understanding of the Deen, piety, trustworthiness,
              sagacity, soundness of opinion, understanding of affairs, power
              of decision, gentleness and forbearance, familiarity with the
              temperament of the Islamic movement and devotion thereto,
              abidance by the Jamaat Constitution, steadfastness in the way of
              God and organizational capacity.
            </li>
          </ol>

          <h4>Duties</h4>

          <p>
            <strong>Article 43:</strong> The duties of the Secretary-General
            shall be as stated hereunder:
          </p>

          <ol>
            <li>
              He shall supervise the management and functioning of all the
              departments at the headquarters;
            </li>
            <li>Maintain general discipline in the Jamaat;</li>
            <li>
              Keep in touch with and be watchful of all the administrative
              zones and issue instructions to them as and when required.
            </li>
          </ol>

          <p>
            <strong>Article 44:</strong> The Secretary-General shall perform
            his duties as per Article 43 under the directions of the
            Amir-e-Jamaat; and in that regard shall be answerable to the
            Amir-e-Jamaat.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Zonal Units</h3>

          <h4>Organizational Zones</h4>

          <p>
            <strong>Article 45:</strong>
          </p>

          <p>
            <strong>(a)</strong> For organizational purposes the Amir-e-Jamaat
            shall constitute Zonal Units, and in that connection he shall take
            into consideration the suggestions of the members of the Central
            Advisory Council.
          </p>

          <p>
            <strong>(b)</strong> The organizational set-up of a Zonal Unit
            shall comprise the Zonal Amir and the Advisory Council of the zone.
          </p>

          <h4>Zonal Amir</h4>

          <p>
            <strong>Article 46:</strong>
          </p>

          <p>
            <strong>(a)</strong> For every Zonal Unit there shall be a Zonal
            Amir, appointed by the Amir-e-Jamaat, in consultation with the
            Advisory Council of the Zone concerned and shall also keep in mind
            the opinion of the members in the zone, as also the interest of the
            Jamaat.
          </p>

          <p>
            <strong>(b)</strong> The Zonal Amir, under the directions of the
            headquarters, shall be responsible for the management and
            functioning of the Jamaat units in his zone and for the Tarbiyat and
            guidance of the members thereof.
          </p>

          <p>
            <strong>(c)</strong> The Zonal Amir may perform his duties through
            his assistants also.
          </p>

          <h4>Requisite Qualifications for the Zonal Amir</h4>

          <p>
            <strong>Article 47:</strong> The following qualities shall be kept
            in view in the selection of a Zonal Amir:
          </p>

          <ol>
            <li>
              He should not be an aspirant for, nor desirous of, the office of
              the Zonal Amir or any other office under the Jamaat.
            </li>

            <li>
              He should be on the whole superior to the generality of members
              in the zone in respect of knowledge of the Deen, piety,
              trustworthiness and integrity, understanding of affairs,
              forbearance, acquaintance with the temperament of the Islamic
              movement and devotion thereto, abidance by the Jamaat
              Constitution, missionary efforts, steadfastness in the way of God
              and organizational ability.
            </li>
          </ol>
        </section>

        <section className="constitution-article">
          <h3>Zonal Advisory Councils</h3>

          <p>
            <strong>Article 48:</strong>
          </p>

          <ol type="a">
            <li>For every Zonal Amir there shall be an Advisory Council.</li>
            <li>
              The Zonal Amir shall fix the number of members of the Zonal
              Advisory Council.
            </li>
            <li>
              Members of the zone shall elect members of the Zonal Advisory
              Council from among themselves.
            </li>
            <li>The term of the Zonal Advisory Council shall be four years.</li>
          </ol>

          <p>
            <strong>Article 49:</strong> The following qualities shall be kept
            in view in electing a person for the membership of the Zonal
            Advisory Council:
          </p>

          <ol>
            <li>
              He should be neither an aspirant for, nor desirous of the
              membership of the Zonal Advisory Council or any other office
              under the Jamaat;
            </li>
            <li>
              He should be on the whole superior to the other members of the
              zone in respect of understanding of the Deen, piety,
              trustworthiness, sagacity and soundness of opinion, understanding
              of affairs, familiarity with the temperament of the Islamic
              movement and devotion thereto, abidance by the Jamaat
              Constitution and steadfastness in the way of God.
            </li>
          </ol>

          <p>
            <strong>Article 50:</strong> The Zonal Amir shall seek the advice
            of the Advisory Council of his zone in all important matters. The
            Zonal Advisory Council shall meet ordinarily twice a year.
          </p>

          <p>
            <strong>Article 51:</strong> The Zonal Amir shall communicate the
            decisions of the Zonal Advisory Council, together with relevant
            details, within fifteen days from the day these are taken, to the
            Amir-e-Jamaat for approval.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Local Units</h3>

          <h4>Local Jamaats</h4>

          <p>
            <strong>Article 52:</strong> A Local Jamaat shall be set up at a
            place where there be more than one member of the Jamaat, but if
            there be only one member at a given place, then he shall be linked
            directly with his Zonal Amir and shall act according to his
            instructions.
          </p>

          <h4>Local Amir</h4>

          <p>
            <strong>Article 53:</strong> Every Local Jamaat shall have an Amir
            whose appointment shall be made by the Amir-e-Jamaat, keeping in
            mind the views of local members, the opinion of the Zonal Amir, and
            the interests of the Jamaat.
          </p>

          <p>
            <strong>Article 54:</strong> The Local Amir shall, under the
            directions of the Zonal Amir, be responsible for managing the
            affairs and functioning of his unit and for the guidance and
            Tarbiyat of the members under his charge.
          </p>

          <h4>Requisite Qualifications for Local Amir</h4>

          <p>
            <strong>Article 55:</strong> The following qualities shall be kept
            in view in the selection of a Local Amir:
          </p>

          <ol>
            <li>
              He should be neither an aspirant for, nor desirous of the office
              of the Local Amir or any other office under the Jamaat.
            </li>

            <li>
              He should be on the whole superior to all local members in
              respect of piety, acquaintance with the Deen, trustworthiness and
              integrity, understanding of affairs, forbearance, familiarity
              with the temperament of the Islamic movement and devotion
              thereto, abidance by the Jamaat Constitution, missionary efforts,
              steadfastness in the way of God, and organizational ability.
            </li>
          </ol>

          <h4>The Relationship between Local Amir and Zonal Amir</h4>

          <p>
            <strong>Article 56:</strong> The Local Amir shall be answerable
            before the Zonal Amir in respect of his relevant duties.
          </p>
        </section>
      </>
    ),
  },

  {
    id: "part-4",
    title: "Constitution Part-4",
    content: (
      <>
        <section className="constitution-article">
          <h3>The Treasury</h3>

          <p>
            <strong>Article 57:</strong>
          </p>

          <p>
            <strong>(a)</strong> There shall be established a local treasury
            for every local Jamaat, and a Zonal treasury for every zone and a
            Central treasury at the Jamaat headquarters.
          </p>

          <p>
            <strong>(b)</strong> The Amir-e-Jamaat may, if he deems necessary
            in the interest of the Jamaat, merge any local treasury with the
            Zonal or the Central treasury.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Zakat and Ushr</h3>

          <p>
            <strong>Article 58:</strong> The members of the Jamaat shall
            deposit their Zakat and Ushr in the respective local treasuries.
          </p>

          <p>
            <strong>Explanation:</strong> The Amir-e-Jamaat shall prescribe
            suitable norms in respect of the Zakat and Ushr of individual
            members.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Central Treasury</h3>

          <p>
            <strong>Article 59:</strong> The Central treasury shall be under
            the charge of Amir-e-Jamaat, out of which he shall spend on
            relevant heads of account in accordance with the approved budget.
          </p>

          <p>
            <strong>Explanation:</strong> The Amir-e-Jamaat shall have the
            authority, subject to provisions of Article 29, to transfer funds
            earmarked for one head of account to another, and to make
            appropriations, in excess of the approved budget, to meet
            unforeseen contingencies.
          </p>

          <p>
            <strong>Article 60:</strong> The audit of accounts of the Central
            Treasury shall be caused to be made annually by some auditor whose
            appointment shall be made by the Central Advisory Council. The
            auditor’s report shall be presented in a meeting of the Central
            Advisory Council.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Zonal Treasury</h3>

          <p>
            <strong>Article 61:</strong>
          </p>

          <p>
            <strong>(a)</strong> The treasury of every zone shall be under the
            charge of its Amir, whence he shall spend on relevant heads of
            account in consultation with the Advisory Council of his zone.
          </p>

          <p>
            <strong>(b)</strong> Every Zonal Amir shall be answerable to the
            Amir-e-Jamaat in respect of the income and expenditure of the
            treasury of his zone.
          </p>

          <p>
            <strong>(c)</strong> The accounts of the treasury of the zone will
            be got audited every year through an auditor to be appointed by the
            Zonal Advisory Council.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Local Treasury</h3>

          <p>
            <strong>Article 62:</strong>
          </p>

          <p>
            <strong>(a)</strong> Every local treasury shall be under the charge
            of the Local Amir, out of which he shall expend on relevant heads
            of account in consultation with local members.
          </p>

          <p>
            <strong>(b)</strong> Every Local Amir shall be answerable to the
            Zonal Amir in respect of the income and expenditure of his treasury.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Management and Working of the Treasury</h3>

          <p>
            <strong>Article 63:</strong> The Amir-e-Jamaat shall frame rules
            and regulations for the working of the treasuries.
          </p>
        </section>
      </>
    ),
  },

  {
    id: "part-5",
    title: "Constitution Part-5",
    content: (
      <>
        <section className="constitution-article">
          <h3>Vacancies</h3>

          <p>
            <strong>Article 64:</strong> Vacancies, if any, in the Council of
            Representatives and/or the Central Advisory Council and/or the
            Zonal Advisory Council shall be filled up as per relevant rules,
            within three months from the date these have been so caused, unless
            the vacancy is caused during the last six-month period of the term
            of the concerned Council.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Resignation</h3>

          <p>
            <strong>Article 65:</strong>
          </p>

          <ol type="a">
            <li>
              If an office-bearer, other than the Amir-e-Jamaat, tenders
              resignation from his office, the Amir-e-Jamaat shall have the
              authority to take a decision in respect of his resignation.
            </li>

            <li>
              The Council of Representatives shall be competent to take
              decision in respect of the resignation by the Amir-e-Jamaat.
            </li>

            <li>
              The person tendering his resignation shall continue to hold
              office till such time as his resignation be accepted.
            </li>
          </ol>

          <p>
            <strong>Article 66:</strong> One who tenders his resignation from
            the membership of the Jamaat may be allowed a maximum period of one
            month to reconsider his decision.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Removal</h3>

          <p>
            <strong>Article 67:</strong> The appointing or selecting authority
            for an office shall be competent to remove the incumbent concerned,
            provided that such removal shall be effected strictly in accordance
            with the procedure laid down in this Constitution for his election
            or appointment.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Expulsion</h3>

          <p>
            <strong>Article 68:</strong> The expulsion of a member from the
            Jamaat may take place on any one of the following grounds only:
          </p>

          <p>When and if he –</p>

          <ol>
            <li>contravenes, by word or deed, Article 6 of this Constitution;</li>
            <li>
              infringes any clause of Article 8 and does not desist from that
              infringement;
            </li>
            <li>acts against the settled policy of the Jamaat;</li>
            <li>
              adopts an attitude detrimental to Jamaat’s discipline or to its
              moral and religious position;
            </li>
            <li>
              it becomes apparent from his conduct that he is no more
              interested in the work of the Jamaat;
            </li>
            <li>gives up domicile of the Indian Union.</li>
          </ol>
        </section>

        <section className="constitution-article">
          <h3>Procedure Before Expulsion</h3>

          <p>
            <strong>Article 69:</strong>
          </p>

          <p>
            <strong>(a)</strong> Every member of the Jamaat, prior to his
            expulsion shall be informed of reasons thereof and allowed two
            months time to submit an explanation.
          </p>

          <p>
            <strong>(b)</strong> The Amir-e-Jamaat may, if so deemed necessary,
            suspend a member, pending a decision on his expulsion. Provided
            that the Zonal Amir may also, if he deems it unavoidable, suspend a
            member pending the decision of the Amir-e-Jamaat.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Suspension of Jamaat Units</h3>

          <p>
            <strong>Article 70:</strong> When and if it is expedient and in the
            interest of the Jamaat, the Amir-e-Jamaat shall be competent to
            suspend or dissolve a subordinate branch of the Jamaat; in this
            regard he shall seek the advice of such members of the Central
            Advisory Council as be available at the time.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Powers of Framing By-laws</h3>

          <p>
            <strong>Article 71:</strong> To fulfill the intent of this
            Constitution and to organise the missionary activities the
            Amir-e-Jamaat shall frame by-laws, as many be required. In this
            connection he shall also seek advice from members of the Central
            Advisory Council and shall give due regard to the same.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Interpretation of the Constitution</h3>

          <p>
            <strong>Article 72:</strong> Differences, if any, in interpreting
            this Constitution shall be resolved in a meeting of the Central
            Advisory Council.
          </p>
        </section>

        <section className="constitution-article">
          <h3>Amendment in the Constitution</h3>

          <p>
            <strong>Article 73:</strong> If any proposal for amendment in the
            Jamaat’s Constitution is made by the Amir-e-Jamaat or by a member
            of the Central Advisory Council, or, when made by any other member
            of the Jamaat, in the opinion of the Amir-e-Jamaat or a member of
            the Advisory Council it merits consideration, the Central Advisory
            Council shall formulate its recommendations regarding the same and
            those shall be placed before the Council of Representatives for
            decision.
          </p>

          <p>
            <strong>Article 74:</strong> If the Amir-e-Jamaat or any fifteen
            members of the Council of Representatives present be in favour of
            considering any proposal for amendment in the Constitution, such
            proposal may be placed in the meeting of the Council of
            Representatives for consideration and decision notwithstanding the
            provision of Article 73.
          </p>

          <p>
            <strong>Article 75:</strong> If the Central Advisory Council is of
            the opinion that the proposals for an amendment in the Jamaat’s
            Constitution are only minor in nature, the decision on such
            proposals may also be taken by seeking the opinion of the members
            of the Council of Representatives through correspondence.
          </p>
        </section>
      </>
    ),
  },
];

const Constitution: React.FC = () => {
  const [activePart, setActivePart] = useState("part-1");

  const selectedPart =
    constitutionParts.find((part) => part.id === activePart) ||
    constitutionParts[0];

  return (
    <div className="constitution-page">

      {/* =========================
          HERO
      ========================== */}

      <section className="constitution-hero">
        <div className="constitution-hero-overlay"></div>

        <div className="constitution-hero-content">
          <p className="constitution-hero-label">
            Official Constitution
          </p>

          <h1>
            The Constitution of
            <br />
            Jamaat-e-Islami Hind
          </h1>

          <p>
            Explore the Constitution of Jamaat-e-Islami Hind through its
            five parts.
          </p>
        </div>
      </section>

      {/* =========================
          MAIN CONTENT
      ========================== */}

      <main className="constitution-main">

        <div className="constitution-container">

          {/* PAGE HEADING */}

          <div className="constitution-heading">
            <p className="constitution-eyebrow">
              Jamaat-e-Islami Hind
            </p>

            <h2>
              The Constitution of Jamaat-e-Islami Hind
            </h2>

            <div className="constitution-heading-line"></div>

            <p className="constitution-intro">
              Select a section below to read the corresponding part of the
              Constitution.
            </p>
          </div>

          {/* =========================
              NAVIGATION BUTTONS
          ========================== */}

          <div className="constitution-navigation">

            {constitutionParts.map((part, index) => (
              <button
                key={part.id}
                type="button"
                className={`constitution-nav-button ${
                  activePart === part.id ? "active" : ""
                }`}
                onClick={() => setActivePart(part.id)}
              >
                <span className="constitution-nav-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="constitution-nav-text">
                  {part.title}
                </span>
              </button>
            ))}

          </div>

          {/* =========================
              ACTIVE PART
          ========================== */}

          <section className="constitution-card">

            <div className="constitution-card-header">

              <div>
                <p className="constitution-card-label">
                  Constitution
                </p>

                <h3>{selectedPart.title}</h3>
              </div>

              <div className="constitution-card-number">
                {String(
                  constitutionParts.findIndex(
                    (part) => part.id === selectedPart.id
                  ) + 1
                ).padStart(2, "0")}
              </div>

            </div>

            <div className="constitution-card-divider"></div>

            <div className="constitution-content">
              {selectedPart.content}
            </div>

          </section>

        </div>

      </main>
    </div>
  );
};

export default Constitution;