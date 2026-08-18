import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo/JIH-MH-Logo_small.png";

const PRIMARY = "#063561";

const Navbar: React.FC = () => {
  const location = useLocation();

  // =====================================================
  // MENU STATES
  // =====================================================

  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const [mobileOpenMenu, setMobileOpenMenu] =
    useState<string | null>(null);

  const [mobileOpen, setMobileOpen] = useState(false);

  // =====================================================
  // CLOSE ALL MENUS
  // =====================================================

  const closeMenus = () => {
    setOpenMenu(null);
    setMobileOpenMenu(null);
    setMobileOpen(false);
  };

  // =====================================================
  // ACTIVE ROUTE HELPERS
  // =====================================================

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    return location.pathname.startsWith(path);
  };

  const isSectionActive = (section: string) => {
    return location.pathname.startsWith(`/${section}`);
  };

  // =====================================================
  // DESKTOP LINK CLASS
  // Active item gets underline
  // =====================================================

  const desktopLinkClass = (active: boolean) =>
    `relative px-4 py-7 text-sm font-semibold transition-colors ${
      active
        ? "bg-[#eef5fa] text-[#063561]"
        : "text-gray-700 hover:bg-[#eef5fa] hover:text-[#063561]"
    } ${
      active
        ? "after:absolute after:bottom-0 after:left-4 after:right-4 after:h-[3px] after:rounded-full after:bg-[#063561] after:content-['']"
        : ""
    }`;

  // =====================================================
  // HEADER
  // =====================================================

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">

      {/* =====================================================
          HEADER INNER
      ===================================================== */}

      <div className="mx-auto flex min-h-[80px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* =====================================================
            LOGO
        ===================================================== */}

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

        {/* =====================================================
            DESKTOP NAVIGATION
        ===================================================== */}

        <nav className="hidden items-center lg:flex">

          {/* =====================================================
              HOME
          ===================================================== */}

          <Link
            to="/"
            onClick={closeMenus}
            className={desktopLinkClass(isActive("/"))}
          >
            Home
          </Link>

          {/* =====================================================
              ORGANIZATION
          ===================================================== */}

          <DesktopDropdown
            title="Organization"
            isOpen={openMenu === "organization"}
            isActive={isSectionActive("organization")}
            onOpen={() => setOpenMenu("organization")}
            onClose={() => setOpenMenu(null)}
          >
            <DropdownLink
              to="/organization/history"
              active={isActive("/organization/history")}
              onClick={closeMenus}
            >
              History
            </DropdownLink>

            <DropdownLink
              to="/organization/ideology"
              active={isActive("/organization/ideology")}
              onClick={closeMenus}
            >
              Ideology
            </DropdownLink>

            <DropdownLink
              to="/organization/philosophy"
              active={isActive("/organization/philosophy")}
              onClick={closeMenus}
            >
              Philosophy
            </DropdownLink>

            <DropdownLink
              to="/organization/legacy"
              active={isActive("/organization/legacy")}
              onClick={closeMenus}
            >
              Legacy
            </DropdownLink>

            <DropdownLink
              to="/organization/values"
              active={isActive("/organization/values")}
              onClick={closeMenus}
            >
              Values
            </DropdownLink>

            <DropdownLink
              to="/organization/objective-and-methodology"
              active={isActive(
                "/organization/objective-and-methodology"
              )}
              onClick={closeMenus}
            >
              Objective and Methodology
            </DropdownLink>

            <DropdownLink
              to="/organization/constitution"
              active={isActive("/organization/constitution")}
              onClick={closeMenus}
            >
              Constitution
            </DropdownLink>
          </DesktopDropdown>

          {/* =====================================================
              LEADERSHIP
          ===================================================== */}

          <DesktopDropdown
            title="Leadership"
            isOpen={openMenu === "leadership"}
            isActive={isSectionActive("leadership")}
            onOpen={() => setOpenMenu("leadership")}
            onClose={() => setOpenMenu(null)}
          >
            <DropdownLink
              to="/leadership/state-leadership"
              active={isActive("/leadership/state-leadership")}
              onClick={closeMenus}
            >
              State Leadership
            </DropdownLink>

            <DropdownLink
              to="/leadership/state-advisory-council"
              active={isActive(
                "/leadership/state-advisory-council"
              )}
              onClick={closeMenus}
            >
              State Advisory Council
            </DropdownLink>

            <DropdownLink
              to="/leadership/department-secretaries"
              active={isActive(
                "/leadership/department-secretaries"
              )}
              onClick={closeMenus}
            >
              Department Secretaries
            </DropdownLink>

            <DropdownLink
              to="/leadership/local-leadership"
              active={isActive("/leadership/local-leadership")}
              onClick={closeMenus}
            >
              Local Leadership
            </DropdownLink>
          </DesktopDropdown>

          {/* =====================================================
              MEDIA
          ===================================================== */}

          <DesktopDropdown
            title="Media"
            isOpen={openMenu === "media"}
            isActive={isSectionActive("media")}
            onOpen={() => setOpenMenu("media")}
            onClose={() => setOpenMenu(null)}
          >
            <DropdownLink
              to="/media/press-releases"
              active={isActive("/media/press-releases")}
              onClick={closeMenus}
            >
              Press Releases
            </DropdownLink>

            <DropdownLink
              to="/media/zonal-activities"
              active={isActive("/media/zonal-activities")}
              onClick={closeMenus}
            >
              Zonal Activities
            </DropdownLink>

            <DropdownLink
              to="/media/videos"
              active={isActive("/media/videos")}
              onClick={closeMenus}
            >
              Videos
            </DropdownLink>

            <DropdownLink
              to="/media/media-coverage"
              active={isActive("/media/media-coverage")}
              onClick={closeMenus}
            >
              Media Coverage
            </DropdownLink>
          </DesktopDropdown>

          {/* =====================================================
              PUBLICATIONS
          ===================================================== */}

          <DesktopDropdown
            title="Publications"
            isOpen={openMenu === "publications"}
            isActive={false}
            onOpen={() => setOpenMenu("publications")}
            onClose={() => setOpenMenu(null)}
          >
            <DisabledDropdownItem>
              Shodhan
            </DisabledDropdownItem>

            <DisabledDropdownItem>
              Nishan-E-Raah
            </DisabledDropdownItem>
          </DesktopDropdown>

          {/* =====================================================
              CONTACT
          ===================================================== */}

          <Link
            to="/contact"
            onClick={closeMenus}
            className={`relative ml-3 rounded-md px-5 py-3 text-sm font-semibold ${
              isActive("/contact")
                ? "after:absolute after:-bottom-1 after:left-5 after:right-5 after:h-[3px] after:rounded-full after:bg-[#063561] after:content-['']"
                : ""
            }`}
            style={{
              backgroundColor: PRIMARY,
              color: "#ffffff",
            }}
          >
            Contact
          </Link>
        </nav>

        {/* =====================================================
            MOBILE MENU BUTTON
        ===================================================== */}

        <button
          type="button"
          onClick={() => {
            if (mobileOpen) {
              setMobileOpen(false);
              setMobileOpenMenu(null);
            } else {
              setMobileOpen(true);
            }
          }}
          className="rounded-md border border-gray-300 p-2 text-gray-700 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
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

      {/* =====================================================
          MOBILE NAVIGATION
      ===================================================== */}

      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white lg:hidden">

          <div className="px-5 py-4">

            {/* =====================================================
                HOME
            ===================================================== */}

            <Link
              to="/"
              onClick={closeMenus}
              className={`relative block border-b border-gray-100 py-4 ${
                isActive("/")
                  ? "font-bold text-[#063561] after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-12 after:rounded-full after:bg-[#063561] after:content-['']"
                  : "font-semibold text-gray-700"
              }`}
            >
              Home
            </Link>

            {/* =====================================================
                ORGANIZATION
            ===================================================== */}

            <MobileMenu
              title="Organization"
              open={mobileOpenMenu === "organization"}
              active={isSectionActive("organization")}
              onClick={() =>
                setMobileOpenMenu(
                  mobileOpenMenu === "organization"
                    ? null
                    : "organization"
                )
              }
            >
              <MobileLink
                to="/organization/history"
                active={isActive("/organization/history")}
                onClick={closeMenus}
              >
                History
              </MobileLink>

              <MobileLink
                to="/organization/ideology"
                active={isActive("/organization/ideology")}
                onClick={closeMenus}
              >
                Ideology
              </MobileLink>

              <MobileLink
                to="/organization/philosophy"
                active={isActive("/organization/philosophy")}
                onClick={closeMenus}
              >
                Philosophy
              </MobileLink>

              <MobileLink
                to="/organization/legacy"
                active={isActive("/organization/legacy")}
                onClick={closeMenus}
              >
                Legacy
              </MobileLink>

              <MobileLink
                to="/organization/values"
                active={isActive("/organization/values")}
                onClick={closeMenus}
              >
                Values
              </MobileLink>

              <MobileLink
                to="/organization/objective-and-methodology"
                active={isActive(
                  "/organization/objective-and-methodology"
                )}
                onClick={closeMenus}
              >
                Objective and Methodology
              </MobileLink>

              <MobileLink
                to="/organization/constitution"
                active={isActive("/organization/constitution")}
                onClick={closeMenus}
              >
                Constitution
              </MobileLink>
            </MobileMenu>

            {/* =====================================================
                LEADERSHIP
            ===================================================== */}

            <MobileMenu
              title="Leadership"
              open={mobileOpenMenu === "leadership"}
              active={isSectionActive("leadership")}
              onClick={() =>
                setMobileOpenMenu(
                  mobileOpenMenu === "leadership"
                    ? null
                    : "leadership"
                )
              }
            >
              <MobileLink
                to="/leadership/state-leadership"
                active={isActive("/leadership/state-leadership")}
                onClick={closeMenus}
              >
                State Leadership
              </MobileLink>

              <MobileLink
                to="/leadership/state-advisory-council"
                active={isActive(
                  "/leadership/state-advisory-council"
                )}
                onClick={closeMenus}
              >
                State Advisory Council
              </MobileLink>

              <MobileLink
                to="/leadership/department-secretaries"
                active={isActive(
                  "/leadership/department-secretaries"
                )}
                onClick={closeMenus}
              >
                Department Secretaries
              </MobileLink>

              <MobileLink
                to="/leadership/local-leadership"
                active={isActive(
                  "/leadership/local-leadership"
                )}
                onClick={closeMenus}
              >
                Local Leadership
              </MobileLink>
            </MobileMenu>

            {/* =====================================================
                MEDIA
            ===================================================== */}

            <MobileMenu
              title="Media"
              open={mobileOpenMenu === "media"}
              active={isSectionActive("media")}
              onClick={() =>
                setMobileOpenMenu(
                  mobileOpenMenu === "media"
                    ? null
                    : "media"
                )
              }
            >
              <MobileLink
                to="/media/press-releases"
                active={isActive("/media/press-releases")}
                onClick={closeMenus}
              >
                Press Releases
              </MobileLink>

              <MobileLink
                to="/media/zonal-activities"
                active={isActive("/media/zonal-activities")}
                onClick={closeMenus}
              >
                Zonal Activities
              </MobileLink>

              <MobileLink
                to="/media/videos"
                active={isActive("/media/videos")}
                onClick={closeMenus}
              >
                Videos
              </MobileLink>

              <MobileLink
                to="/media/media-coverage"
                active={isActive("/media/media-coverage")}
                onClick={closeMenus}
              >
                Media Coverage
              </MobileLink>
            </MobileMenu>

            {/* =====================================================
                PUBLICATIONS
            ===================================================== */}

            <MobileMenu
              title="Publications"
              open={mobileOpenMenu === "publications"}
              active={false}
              onClick={() =>
                setMobileOpenMenu(
                  mobileOpenMenu === "publications"
                    ? null
                    : "publications"
                )
              }
            >
              <DisabledMobileLink>
                Shodhan
              </DisabledMobileLink>

              <DisabledMobileLink>
                Nishan-E-Raah
              </DisabledMobileLink>
            </MobileMenu>

            {/* =====================================================
                CONTACT
            ===================================================== */}

            <Link
              to="/contact"
              onClick={closeMenus}
              className={`relative mt-4 block rounded-md px-5 py-3 text-center font-semibold text-white ${
                isActive("/contact")
                  ? "after:absolute after:-bottom-1 after:left-1/2 after:h-[3px] after:w-12 after:-translate-x-1/2 after:rounded-full after:bg-[#063561] after:content-['']"
                  : ""
              }`}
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
  isActive: boolean;
  onOpen: () => void;
  onClose: () => void;
  children: React.ReactNode;
}

const DesktopDropdown: React.FC<DesktopDropdownProps> = ({
  title,
  isOpen,
  isActive,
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
        onClick={() => {
          if (isOpen) {
            onClose();
          } else {
            onOpen();
          }
        }}
        className={`relative flex items-center gap-1 px-4 py-7 text-sm font-semibold ${
          isActive
            ? "bg-[#eef5fa] text-[#063561]"
            : "text-gray-700 hover:bg-[#eef5fa] hover:text-[#063561]"
        } ${
          isActive
            ? "after:absolute after:bottom-0 after:left-4 after:right-4 after:h-[3px] after:rounded-full after:bg-[#063561] after:content-['']"
            : ""
        }`}
      >
        {title}

        <svg
          className={`h-4 w-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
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
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const DropdownLink: React.FC<DropdownLinkProps> = ({
  to,
  active,
  onClick,
  children,
}) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`relative block px-5 py-3 text-sm ${
        active
          ? "bg-[#eef5fa] font-semibold text-[#063561]"
          : "font-medium text-gray-700 hover:bg-[#eef5fa] hover:text-[#063561]"
      } ${
        active
          ? "before:absolute before:bottom-0 before:left-5 before:right-5 before:h-[2px] before:rounded-full before:bg-[#063561] before:content-['']"
          : ""
      }`}
    >
      {children}
    </Link>
  );
};


/* =====================================================
   DISABLED DESKTOP DROPDOWN ITEM
===================================================== */

interface DisabledDropdownItemProps {
  children: React.ReactNode;
}

const DisabledDropdownItem: React.FC<
  DisabledDropdownItemProps
> = ({ children }) => {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      className="block w-full cursor-default px-5 py-3 text-left text-sm font-medium text-gray-400"
    >
      {children}
    </button>
  );
};


/* =====================================================
   MOBILE MENU
===================================================== */

interface MobileMenuProps {
  title: string;
  open: boolean;
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  title,
  open,
  active,
  onClick,
  children,
}) => {
  return (
    <div
      className={`relative border-b border-gray-100 ${
        active ? "bg-[#f8fbfd]" : ""
      } ${
        active
          ? "after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-12 after:rounded-full after:bg-[#063561] after:content-['']"
          : ""
      }`}
    >
      <button
        type="button"
        onClick={onClick}
        aria-expanded={open}
        className={`flex w-full items-center justify-between py-4 ${
          active
            ? "font-bold text-[#063561]"
            : "font-semibold text-gray-700"
        }`}
      >
        <span>{title}</span>

        {/* =================================================
            PLUS / MINUS ICON
        ================================================= */}

        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full text-[#063561] ${
            open
              ? "bg-[#eef5fa]"
              : "bg-transparent"
          }`}
        >
          {open ? (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 12h14"
              />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 5v14M5 12h14"
              />
            </svg>
          )}
        </span>
      </button>

      {/* =================================================
          SUBMENU
      ================================================= */}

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
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const MobileLink: React.FC<MobileLinkProps> = ({
  to,
  active,
  onClick,
  children,
}) => {
  const linkClass = `relative block py-2.5 text-sm ${
    active
      ? "font-semibold text-[#063561]"
      : "text-gray-600 hover:text-[#063561]"
  } ${
    active
      ? "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-8 after:rounded-full after:bg-[#063561] after:content-['']"
      : ""
  }`;

  return (
    <Link
      to={to}
      onClick={onClick}
      className={linkClass}
    >
      {children}
    </Link>
  );
};


/* =====================================================
   DISABLED MOBILE LINK
===================================================== */

interface DisabledMobileLinkProps {
  children: React.ReactNode;
}

const DisabledMobileLink: React.FC<
  DisabledMobileLinkProps
> = ({ children }) => {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      className="block w-full cursor-default py-2.5 text-left text-sm text-gray-400"
    >
      {children}
    </button>
  );
};


export default Navbar;