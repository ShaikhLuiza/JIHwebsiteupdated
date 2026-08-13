
import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo/JIH-MH-Logo_small.png";

const PRIMARY = "#063561";
const PRIMARY_LIGHT = "#eef5fa";

const Navbar: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenus = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">

      {/* =========================
          HEADER
      ========================== */}
      <div className="mx-auto flex min-h-[80px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* =========================
            LOGO
        ========================== */}
        <Link
          to="/"
          onClick={closeMenus}
          className="flex items-center"
        >
          <img
            src={logo}
            alt="Jamaat-E-Islami Hind Maharashtra"
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* =========================
            DESKTOP NAVIGATION
        ========================== */}
        <nav className="hidden items-center lg:flex">

          {/* Home */}
          <Link
            to="/"
            onClick={closeMenus}
            className="px-4 py-7 text-sm font-semibold text-gray-700 hover:bg-[#eef5fa] hover:text-[#063561]"
          >
            Home
          </Link>

          {/* Organization */}
          <DesktopDropdown
            title="Organization"
            isOpen={openMenu === "organization"}
            onOpen={() => setOpenMenu("organization")}
            onClose={() => setOpenMenu(null)}
          >
            <DropdownLink
              to="/organization/history"
              onClick={closeMenus}
            >
              History
            </DropdownLink>

            <DropdownLink
              to="/organization/ideology"
              onClick={closeMenus}
            >
              Ideology
            </DropdownLink>

            <DropdownLink
              to="/organization/philosophy"
              onClick={closeMenus}
            >
              Philosophy
            </DropdownLink>

            <DropdownLink
              to="/organization/legacy"
              onClick={closeMenus}
            >
              Legacy
            </DropdownLink>

            <DropdownLink
              to="/organization/values"
              onClick={closeMenus}
            >
              Values
            </DropdownLink>

            <DropdownLink
              to="/organization/objective-and-methodology"
              onClick={closeMenus}
            >
              Objective and Methodology
            </DropdownLink>

            <DropdownLink
              to="/organization/constitution"
              onClick={closeMenus}
            >
              Constitution
            </DropdownLink>
          </DesktopDropdown>

          {/* Leadership */}
          <DesktopDropdown
            title="Leadership"
            isOpen={openMenu === "leadership"}
            onOpen={() => setOpenMenu("leadership")}
            onClose={() => setOpenMenu(null)}
          >
            <DropdownLink
              to="/leadership/state-leadership"
              onClick={closeMenus}
            >
              State Leadership
            </DropdownLink>

            <DropdownLink
              to="/leadership/state-advisory-council"
              onClick={closeMenus}
            >
              State Advisory Council
            </DropdownLink>

            <DropdownLink
              to="/leadership/department-secretaries"
              onClick={closeMenus}
            >
              Department Secretaries
            </DropdownLink>

            <DropdownLink
              to="/leadership/local-leadership"
              onClick={closeMenus}
            >
              Local Leadership
            </DropdownLink>
          </DesktopDropdown>

          {/* Media */}
          <DesktopDropdown
            title="Media"
            isOpen={openMenu === "media"}
            onOpen={() => setOpenMenu("media")}
            onClose={() => setOpenMenu(null)}
          >
            <DropdownLink
              to="/media/press-releases"
              onClick={closeMenus}
            >
              Press Releases
            </DropdownLink>

            <DropdownLink
              to="/media/zonal-activities"
              onClick={closeMenus}
            >
              Zonal Activities
            </DropdownLink>

            <DropdownLink
              to="/media/videos"
              onClick={closeMenus}
            >
              Videos
            </DropdownLink>

            <DropdownLink
              to="/media/media-coverage"
              onClick={closeMenus}
            >
              Media Coverage
            </DropdownLink>
          </DesktopDropdown>

          {/* Publications */}
          <DesktopDropdown
            title="Publications"
            isOpen={openMenu === "publications"}
            onOpen={() => setOpenMenu("publications")}
            onClose={() => setOpenMenu(null)}
          >
            <DropdownLink
              to="/publications/shodhan"
              onClick={closeMenus}
            >
              Shodhan
            </DropdownLink>

            <DropdownLink
              to="/publications/nishan-e-raah"
              onClick={closeMenus}
            >
              Nishan-E-Raah
            </DropdownLink>
          </DesktopDropdown>

          {/* Desktop Contact */}
          <Link
            to="/contact"
            onClick={closeMenus}
            className="ml-3 rounded-md px-5 py-3 text-sm font-semibold text-white"
            style={{
              backgroundColor: PRIMARY,
              color: "#ffffff",
            }}
          >
            Contact
          </Link>
        </nav>

        {/* =========================
            MOBILE MENU BUTTON
        ========================== */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-md border border-gray-300 p-2 text-gray-700 lg:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* =========================
          MOBILE NAVIGATION
      ========================== */}
      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white lg:hidden">
          <div className="px-5 py-4">

            {/* Home */}
            <Link
              to="/"
              onClick={closeMenus}
              className="block border-b border-gray-100 py-4 font-semibold text-gray-700 hover:text-[#063561]"
            >
              Home
            </Link>

            {/* Organization */}
            <MobileMenu
              title="Organization"
              open={openMenu === "mobile-organization"}
              onClick={() =>
                setOpenMenu(
                  openMenu === "mobile-organization"
                    ? null
                    : "mobile-organization"
                )
              }
            >
              <MobileLink
                to="/organization/history"
                onClick={closeMenus}
              >
                History
              </MobileLink>

              <MobileLink
                to="/organization/ideology"
                onClick={closeMenus}
              >
                Ideology
              </MobileLink>

              <MobileLink
                to="/organization/philosophy"
                onClick={closeMenus}
              >
                Philosophy
              </MobileLink>

              <MobileLink
                to="/organization/legacy"
                onClick={closeMenus}
              >
                Legacy
              </MobileLink>

              <MobileLink
                to="/organization/values"
                onClick={closeMenus}
              >
                Values
              </MobileLink>

              <MobileLink
                to="/organization/objective-and-methodology"
                onClick={closeMenus}
              >
                Objective and Methodology
              </MobileLink>

              <MobileLink
                to="/organization/constitution"
                onClick={closeMenus}
              >
                Constitution
              </MobileLink>
            </MobileMenu>

            {/* Leadership */}
            <MobileMenu
              title="Leadership"
              open={openMenu === "mobile-leadership"}
              onClick={() =>
                setOpenMenu(
                  openMenu === "mobile-leadership"
                    ? null
                    : "mobile-leadership"
                )
              }
            >
              <MobileLink
                to="/leadership/state-leadership"
                onClick={closeMenus}
              >
                State Leadership
              </MobileLink>

              <MobileLink
                to="/leadership/state-advisory-council"
                onClick={closeMenus}
              >
                State Advisory Council
              </MobileLink>

              <MobileLink
                to="/leadership/department-secretaries"
                onClick={closeMenus}
              >
                Department Secretaries
              </MobileLink>

              <MobileLink
                to="/leadership/local-leadership"
                onClick={closeMenus}
              >
                Local Leadership
              </MobileLink>
            </MobileMenu>

            {/* Media */}
            <MobileMenu
              title="Media"
              open={openMenu === "mobile-media"}
              onClick={() =>
                setOpenMenu(
                  openMenu === "mobile-media"
                    ? null
                    : "mobile-media"
                )
              }
            >
              <MobileLink
                to="/media/press-releases"
                onClick={closeMenus}
              >
                Press Releases
              </MobileLink>

              <MobileLink
                to="/media/zonal-activities"
                onClick={closeMenus}
              >
                Zonal Activities
              </MobileLink>

              <MobileLink
                to="/media/videos"
                onClick={closeMenus}
              >
                Videos
              </MobileLink>

              <MobileLink
                to="/media/media-coverage"
                onClick={closeMenus}
              >
                Media Coverage
              </MobileLink>
            </MobileMenu>

            {/* Publications */}
            <MobileMenu
              title="Publications"
              open={openMenu === "mobile-publications"}
              onClick={() =>
                setOpenMenu(
                  openMenu === "mobile-publications"
                    ? null
                    : "mobile-publications"
                )
              }
            >
              <MobileLink
                to="/publications/shodhan"
                onClick={closeMenus}
              >
                Shodhan
              </MobileLink>

              <MobileLink
                to="/publications/nishan-e-raah"
                onClick={closeMenus}
              >
                Nishan-E-Raah
              </MobileLink>
            </MobileMenu>

            {/* Mobile Contact */}
            <Link
              to="/contact"
              onClick={closeMenus}
              className="mt-4 block rounded-md px-5 py-3 text-center font-semibold text-white"
              style={{
                backgroundColor: PRIMARY,
                color: "#ffffff",
              }}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};


/* =====================================================
   DESKTOP DROPDOWN
===================================================== */

interface DesktopDropdownProps {
  title: string;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  children: React.ReactNode;
}

const DesktopDropdown: React.FC<DesktopDropdownProps> = ({
  title,
  isOpen,
  onOpen,
  onClose,
  children,
}) => {
  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        onClick={onOpen}
        className="flex items-center gap-1 px-4 py-7 text-sm font-semibold text-gray-700 hover:bg-[#eef5fa] hover:text-[#063561]"
      >
        {title}

        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full w-64 overflow-hidden rounded-b-lg border border-gray-200 bg-white py-2 shadow-xl">
          {children}
        </div>
      )}
    </div>
  );
};


/* =====================================================
   DROPDOWN LINK
===================================================== */

interface DropdownLinkProps {
  to: string;
  onClick: () => void;
  children: React.ReactNode;
}

const DropdownLink: React.FC<DropdownLinkProps> = ({
  to,
  onClick,
  children,
}) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block px-5 py-3 text-sm font-medium text-gray-700 hover:bg-[#eef5fa] hover:text-[#063561]"
    >
      {children}
    </Link>
  );
};


/* =====================================================
   MOBILE MENU
===================================================== */

interface MobileMenuProps {
  title: string;
  open: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  title,
  open,
  onClick,
  children,
}) => {
  return (
    <div className="border-b border-gray-100">
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center justify-between py-4 font-semibold text-gray-700 hover:text-[#063561]"
      >
        {title}

        <span className="text-xl font-bold text-[#063561]">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="pb-3 pl-4">
          {children}
        </div>
      )}
    </div>
  );
};


/* =====================================================
   MOBILE LINK
===================================================== */

interface MobileLinkProps {
  to: string;
  onClick: () => void;
  children: React.ReactNode;
}

const MobileLink: React.FC<MobileLinkProps> = ({
  to,
  onClick,
  children,
}) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block py-2.5 text-sm text-gray-600 hover:text-[#063561]"
    >
      {children}
    </Link>
  );
};


export default Navbar;
