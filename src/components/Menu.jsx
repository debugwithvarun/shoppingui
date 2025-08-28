import React from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { GoHomeFill } from 'react-icons/go';
import { RiCustomerServiceFill } from 'react-icons/ri';
import { FaUser } from 'react-icons/fa';
import { FaHandHoldingDollar } from 'react-icons/fa6';
import { IoMdHelpCircleOutline } from 'react-icons/io';
import { FiDollarSign } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Menu = ({ showMenu, setShowMenu }) => {
  return (
    <div
      className={`fixed top-0 left-0 w-full bg-gradient-to-br from-orange-50 via-yellow-50 to-blue-50 shadow-2xl z-50 transition-transform duration-300 ease-in-out ${
        showMenu ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Close Button */}
      <div className="flex items-center justify-between p-4 border-b-2 border-orange-200 bg-white">
        <h1 className="text-xl font-bold text-orange-600">Menu</h1>
        <GiHamburgerMenu
          className="text-2xl text-blue-600 cursor-pointer hover:text-orange-600 transition-colors"
          onClick={() => setShowMenu(!showMenu)}
        />
      </div>

      {/* Menu Links */}
      <nav className="flex flex-col p-6 space-y-4">
        {[
          { to: '/', label: 'Home', icon: <GoHomeFill className="mr-3 text-orange-600" /> },
          { to: '/customer', label: 'Customer Care', icon: <RiCustomerServiceFill className="mr-3 text-orange-600" /> },
          { to: '/login', label: 'My Account', icon: <FaUser className="mr-3 text-orange-600" /> },
          { to: '/trade', label: 'Trade', icon: <FaHandHoldingDollar className="mr-3 text-orange-600" /> },
          { to: '/payment', label: 'Payment', icon: <FiDollarSign className="mr-3 text-orange-600" /> },
          { to: '/help', label: 'About & Help', icon: <IoMdHelpCircleOutline className="mr-3 text-orange-600" /> }
        ].map(({ to, label, icon }, idx) => (
          <Link
            key={idx}
            to={to}
            className="flex items-center text-lg font-medium text-gray-800 p-3 rounded-lg hover:bg-gradient-to-r hover:from-orange-100 hover:to-blue-100 transition-all duration-200"
            onClick={() => setShowMenu(false)}
          >
            {icon}
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Menu;