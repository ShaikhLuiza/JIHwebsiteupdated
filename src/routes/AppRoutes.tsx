import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "../Pages/Home";

// Organization
import History from "../Pages/Organization/History";
import Ideology from "../Pages/Organization/Ideology";
import Philosophy from "../Pages/Organization/Philosophy";
import Legacy from "../Pages/Organization/Legacy";
import Values from "../Pages/Organization/Values";
import ObjectiveMethodology from "../Pages/Organization/ObjectiveMethodology";
import Constitution from "../Pages/Organization/Constitution";

// Leadership
import StateLeadership from "../Pages/Leadership/StateLeadership";
import StateAdvisoryCouncil from "../Pages/Leadership/StateAdvisoryCouncil";
import DepartmentSecretaries from "../Pages/Leadership/DepartmentSecretaries";
import LocalLeadership from "../Pages/Leadership/LocalLeadership";

// Media
import PressReleases from "../Pages/Media/PressReleases";
import PressReleaseDetails from "../Pages/Media/PressReleaseDetails";
import ZonalActivities from "../Pages/Media/ZonalActivities";
import ZonalActivityDetail from "../Pages/Media/ZonalActivityDetail";
import Videos from "../Pages/Media/Videos";
import MediaCoverage from "../Pages/Media/MediaCoverage";

// Contact
import Contact from "../Pages/Contact";

const AppRoutes: React.FC = () => {
  return (
    <Routes>

      {/* =========================
          HOME
      ========================== */}

      <Route
        path="/"
        element={<Home />}
      />


      {/* =========================
          ORGANIZATION
      ========================== */}

      <Route
        path="/organization/history"
        element={<History />}
      />

      <Route
        path="/organization/ideology"
        element={<Ideology />}
      />

      <Route
        path="/organization/philosophy"
        element={<Philosophy />}
      />

      <Route
        path="/organization/legacy"
        element={<Legacy />}
      />

      <Route
        path="/organization/values"
        element={<Values />}
      />

      <Route
        path="/organization/objective-and-methodology"
        element={<ObjectiveMethodology />}
      />

      <Route
        path="/organization/constitution"
        element={<Constitution />}
      />


      {/* =========================
          LEADERSHIP
      ========================== */}

      <Route
        path="/leadership/state-leadership"
        element={<StateLeadership />}
      />

      <Route
        path="/leadership/state-advisory-council"
        element={<StateAdvisoryCouncil />}
      />

      <Route
        path="/leadership/department-secretaries"
        element={<DepartmentSecretaries />}
      />

      <Route
        path="/leadership/local-leadership"
        element={<LocalLeadership />}
      />


      {/* =========================
          MEDIA
      ========================== */}

      <Route
        path="/media/press-releases"
        element={<PressReleases />}
      />

      <Route
        path="/media/press-releases/:id"
        element={<PressReleaseDetails />}
      />

      <Route
        path="/media/zonal-activities"
        element={<ZonalActivities />}
      />

      <Route
        path="/media/zonal-activities/:activityId"
        element={<ZonalActivityDetail />}
      />

      <Route
        path="/media/videos"
        element={<Videos />}
      />

      <Route
        path="/media/media-coverage"
        element={<MediaCoverage />}
      />


      {/* =========================
          CONTACT
      ========================== */}

      <Route
        path="/contact"
        element={<Contact />}
      />

    </Routes>
  );
};

export default AppRoutes;