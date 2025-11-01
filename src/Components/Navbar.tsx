import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="w-full flex justify-end items-center px-12 py-6 bg-transparent absolute top-16 right-12">
      <ul className="flex space-x-10 text-gray-800 font-medium">
        <li className="hover:text-blue-600 cursor-pointer">Work</li>
        <li className="hover:text-blue-600 cursor-pointer">Education</li>
        <li className="hover:text-blue-600 cursor-pointer">About</li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
