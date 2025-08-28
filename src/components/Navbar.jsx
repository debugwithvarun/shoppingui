import { IoIosSearch } from "react-icons/io";
import { IoMicOutline } from "react-icons/io5";
import { FaRegUser } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { IoMdMenu } from "react-icons/io";

const Navbar = ({ showMenu, setShowMenu }) => {
  
  return (
    <div className="w-full bg-gradient-to-r from-orange-100 via-yellow-50 to-blue-100 flex justify-center items-center cursor-pointer py-4 border-b-2 border-orange-200 shadow-lg">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-2 left-20 w-16 h-16 bg-orange-200 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute top-3 right-32 w-12 h-12 bg-blue-200 rounded-full opacity-15"></div>
        <div className="absolute top-1 left-1/2 w-14 h-14 bg-yellow-200 rounded-full opacity-12 animate-pulse"></div>
      </div>

      {/* Desktop Layout */}
      <div className="relative w-[90%] flex items-center max-sm:hidden justify-between gap-[10px]">
        {/* Logo Section */}
        <div className="p-2 flex items-center justify-center gap-3 bg-white rounded-full shadow-md border-2 border-orange-200 hover:shadow-lg transition-all duration-200">
          <img src="/1.png" alt="sunrish" className="w-12 h-8" />
          <h2 className="text-2xl font-extrabold bg-gradient-to-r from-orange-600 via-blue-600 to-yellow-600 bg-clip-text text-transparent">
            Sunrish
          </h2>
        </div>

        {/* Search Bar */}
        <div className="relative flex-[0.5]">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 z-10">
            <IoIosSearch className="text-orange-500 text-xl hover:text-blue-500 transition-colors" />
          </div>
          <input
            type="text"
            className="w-full p-3 border-2 border-orange-200 rounded-full px-12 bg-gradient-to-r from-white to-yellow-50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 shadow-md hover:shadow-lg transition-all duration-200"
            placeholder="Search..."
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 z-10">
            <IoMicOutline className="text-blue-500 text-xl hover:text-orange-500 transition-colors cursor-pointer" />
          </div>
        </div>

        {/* Icons Section */}
        <div className="flex items-center space-x-4 ml-4">
          <div className="p-2 bg-white rounded-full shadow-md border-2 border-orange-200 hover:bg-gradient-to-r hover:from-orange-100 hover:to-yellow-100 hover:shadow-lg transition-all duration-200 cursor-pointer">
            <FaRegUser className="text-orange-600 text-2xl hover:text-blue-600 transition-colors" />
          </div>
          <div className="p-2 bg-white rounded-full shadow-md border-2 border-blue-200 hover:bg-gradient-to-r hover:from-blue-100 hover:to-orange-100 hover:shadow-lg transition-all duration-200 cursor-pointer">
            <IoCartOutline className="text-blue-600 text-2xl hover:text-orange-600 transition-colors" />
          </div>
          <div 
            className="p-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow-md border-2 border-yellow-300 hover:from-orange-400 hover:to-blue-400 hover:shadow-lg transition-all duration-200 cursor-pointer transform hover:-translate-y-1"
            onClick={() => setShowMenu(!showMenu)}
          >
            <IoMdMenu className="text-white text-2xl" />
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="relative w-[95%] flex flex-col sm:hidden justify-center items-between gap-[10px]">
        {/* Top Row - Logo and Icons */}
        <div className="w-full p-2">
          <div className="w-full flex items-center justify-between bg-white rounded-2xl p-3 shadow-md border-2 border-orange-200">
            <div className="flex items-center gap-2">
              <img src="/1.png" alt="sunrish" className="w-12 h-8" />
              <h2 className="text-xl font-bold bg-gradient-to-r from-orange-600 via-blue-600 to-yellow-600 bg-clip-text text-transparent">
                Sunrish
              </h2>
            </div>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-full border border-orange-200">
                <FaRegUser className="text-orange-600 text-xl" />
              </div>
              <div className="p-2 bg-gradient-to-r from-blue-100 to-orange-100 rounded-full border border-blue-200">
                <IoCartOutline className="text-blue-600 text-xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row - Menu and Search */}
        <div className="w-full p-2">
          <div className="flex items-center justify-between gap-[20px] bg-white rounded-2xl p-3 shadow-md border-2 border-blue-200">
            <div 
              className="p-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow-md border border-yellow-300 hover:from-orange-400 hover:to-blue-400 transition-all duration-200 cursor-pointer"
              onClick={() => setShowMenu(!showMenu)}
            >
              <IoMdMenu className="text-white text-xl" />
            </div>
            
            <div className="relative flex-1">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 z-10">
                <IoIosSearch className="text-orange-500 text-xl" />
              </div>
              <input
                type="text"
                className="w-full px-12 py-2 border-2 border-orange-200 rounded-full bg-gradient-to-r from-white to-yellow-50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200"
                placeholder="Search..."
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 z-10">
                <IoMicOutline className="text-blue-500 text-lg cursor-pointer hover:text-orange-500 transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
