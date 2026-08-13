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
  if (!item.children || !isOpen) {
    return null;
  }

  return (
    <div className="absolute left-0 top-full z-50 w-64 overflow-hidden rounded-b-lg border border-gray-200 bg-white py-2 shadow-xl">
      {item.children.map((child) => (
        <Link
          key={child.path}
          to={child.path || "#"}
          onClick={onClose}
          className="block px-5 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-green-50 hover:text-green-700"
        >
          {child.label}
        </Link>
      ))}
    </div>
  );
};

export default DropdownMenu;