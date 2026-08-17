import React from "react";
import { Link } from "react-router-dom";
import type { NavigationItem } from "../../data/navigation";

interface DropdownMenuProps {
  item: NavigationItem;
  isOpen: boolean;
  onClose: () => void;
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({
  item,
  isOpen,
  onClose,
}) => {
  // =====================================================
  // DON'T RENDER IF CLOSED
  // =====================================================

  if (!isOpen || !item.children) {
    return null;
  }

  return (
    <div className="absolute left-0 top-full z-50 w-64 overflow-hidden rounded-b-lg border border-gray-200 bg-white py-2 shadow-xl">

      {item.children.map((child) => {

        // =================================================
        // PUBLICATIONS ARE NON-CLICKABLE
        // =================================================

        const isPublication =
          item.label === "Publications" ||
          child.label === "Shodhan" ||
          child.label === "Nishan-E-Raah";

        if (isPublication) {
          return (
            <button
              key={child.path || child.label}
              type="button"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
              }}
              className="block w-full cursor-default px-5 py-3 text-left text-sm font-medium text-gray-400"
            >
              {child.label}
            </button>
          );
        }

        // =================================================
        // NORMAL DROPDOWN LINK
        // =================================================

        return (
          <Link
            key={child.path}
            to={child.path}
            onClick={onClose}
            className="block px-5 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-[#eef5fa] hover:text-[#063561]"
          >
            {child.label}
          </Link>
        );
      })}

    </div>
  );
};

export default DropdownMenu;