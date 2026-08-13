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
import ZonalActivities from "../Pages/Media/ZonalActivities";
import Videos from "../Pages/Media/Videos";
import MediaCoverage from "../Pages/Media/MediaCoverage";

// Publications
import Shodhan from "../Pages/Publications/Shodhan";
import NishanERaah from "../Pages/Publications/NishanERaah";

// Contact
import Contact from "../Pages/Contact";

const NotFound: React.FC = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist.</p>
      </div>
    </div>
  );
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Organization */}
      <Route path="/organization/history" element={<History />} />

      <Route path="/organization/ideology" element={<Ideology />} />

      <Route
        path="/organization/philosophy"
        element={<Philosophy />}
      />

      <Route path="/organization/legacy" element={<Legacy />} />

      <Route path="/organization/values" element={<Values />} />

      <Route
        path="/organization/objective-and-methodology"
        element={<ObjectiveMethodology />}
      />

      <Route
        path="/organization/constitution"
        element={<Constitution />}
      />

      {/* Leadership */}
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

      {/* Media */}
      <Route
        path="/media/press-releases"
        element={<PressReleases />}
      />

      <Route
        path="/media/zonal-activities"
        element={<ZonalActivities />}
      />

      <Route
        path="/media/videos"
        element={<Videos />}
      />

      <Route
        path="/media/media-coverage"
        element={<MediaCoverage />}
      />

      {/* Publications */}
      <Route
        path="/publications/shodhan"
        element={<Shodhan />}
      />

      <Route
        path="/publications/nishan-e-raah"
        element={<NishanERaah />}
      />

      {/* Contact */}
      <Route path="/contact" element={<Contact />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;