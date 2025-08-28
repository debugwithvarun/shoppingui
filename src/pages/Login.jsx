import React, { useState } from "react";

const LoginPage = () => {
  const [current, setCurrent] = useState("Login");
  const [formData, setFormData] = useState({
    storeName: "",
    name: "",
    email: "",
    phone: "",
    gst: "",
    category: "",
    location: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-blue-100 flex items-center justify-center p-5">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-20 right-16 w-24 h-24 bg-blue-200 rounded-full opacity-25 animate-bounce"></div>
        <div className="absolute bottom-16 left-20 w-28 h-28 bg-yellow-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-20 h-20 bg-orange-300 rounded-full opacity-35"></div>
      </div>

      <div className="relative bg-white p-8 w-full max-w-md rounded-2xl shadow-2xl border-2 border-orange-200">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 via-blue-600 to-yellow-500 bg-clip-text text-transparent mb-2">
            Welcome
          </h1>
          <p className="text-gray-600">Choose your account type</p>
        </div>

        {/* Login/Signup Toggle */}
        <div className="flex flex-col w-full items-center mb-6">
          <div 
            className={`p-3 mb-2 border-2 flex justify-center items-center w-full rounded-lg cursor-pointer transition-all duration-200 ${
              current === "Login" 
                ? "bg-gradient-to-r from-orange-400 to-yellow-400 text-white border-orange-400 shadow-lg transform -translate-y-1" 
                : "border-orange-300 hover:bg-orange-50 hover:border-orange-400"
            }`}
            onClick={() => setCurrent("Login")}
          >
            <span className="font-semibold">Login</span>
          </div>
          
          <div className="text-blue-500 font-medium my-2">Or</div>
          
          <div 
            className={`p-3 mb-2 border-2 flex justify-center items-center w-full rounded-lg cursor-pointer transition-all duration-200 ${
              current === "SignUp" 
                ? "bg-gradient-to-r from-blue-400 to-orange-400 text-white border-blue-400 shadow-lg transform -translate-y-1" 
                : "border-blue-300 hover:bg-blue-50 hover:border-blue-400"
            }`}
            onClick={() => setCurrent("SignUp")}
          >
            <span className="font-semibold">Signup</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              id="storeName"
              name="storeName"
              placeholder="Store Name"
              value={formData.storeName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-b-2 border-orange-200 bg-gradient-to-r from-yellow-25 to-orange-25 focus:border-blue-400 focus:bg-gradient-to-r focus:from-blue-25 focus:to-yellow-25 outline-none transition-all duration-200 rounded-t-lg"
              required
            />
          </div>

          <div>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-b-2 border-orange-200 bg-gradient-to-r from-yellow-25 to-orange-25 focus:border-blue-400 focus:bg-gradient-to-r focus:from-blue-25 focus:to-yellow-25 outline-none transition-all duration-200 rounded-t-lg"
              required
            />
          </div>

          <div>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-b-2 border-orange-200 bg-gradient-to-r from-yellow-25 to-orange-25 focus:border-blue-400 focus:bg-gradient-to-r focus:from-blue-25 focus:to-yellow-25 outline-none transition-all duration-200 rounded-t-lg"
              required
            />
          </div>

          <div>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-b-2 border-orange-200 bg-gradient-to-r from-yellow-25 to-orange-25 focus:border-blue-400 focus:bg-gradient-to-r focus:from-blue-25 focus:to-yellow-25 outline-none transition-all duration-200 rounded-t-lg"
              required
            />
          </div>

          <div>
            <input
              type="text"
              id="gst"
              name="gst"
              placeholder="GST"
              value={formData.gst}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-b-2 border-orange-200 bg-gradient-to-r from-yellow-25 to-orange-25 focus:border-blue-400 focus:bg-gradient-to-r focus:from-blue-25 focus:to-yellow-25 outline-none transition-all duration-200 rounded-t-lg"
              required
            />
          </div>

          <div>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-b-2 border-orange-200 bg-gradient-to-r from-yellow-25 to-orange-25 focus:border-blue-400 focus:bg-gradient-to-r focus:from-blue-25 focus:to-yellow-25 outline-none transition-all duration-200 rounded-t-lg cursor-pointer"
              required
            >
              <option value="">Select Category</option>

              <optgroup
                label="Non - commission"
                className="font-bold text-orange-800 bg-orange-50"
              >
                <option value="retail" className="font-normal text-gray-700">
                  Retail
                </option>
                <option value="hotel" className="font-normal text-gray-700">
                  Hotel
                </option>
                <option value="bakery" className="font-normal text-gray-700">
                  Bakery
                </option>
                <option
                  value="my-family-festival"
                  className="font-normal text-gray-700"
                >
                  My family festival
                </option>
                <option
                  value="temple-festival"
                  className="font-normal text-gray-700"
                >
                  Temple festival
                </option>
              </optgroup>

              <optgroup
                label="commission"
                className="font-bold text-blue-800 bg-blue-50"
              >
                <option value="borker" className="font-normal text-gray-700">
                  Borker
                </option>
                <option value="agent" className="font-normal text-gray-700">
                  Agent
                </option>
              </optgroup>

              <optgroup
                label="Commission"
                className="font-bold text-yellow-800 bg-yellow-50"
              >
                <option
                  value="retail-low-commission"
                  className="font-normal text-gray-700"
                >
                  Retail (low commission for one time)
                </option>
                <option
                  value="hotel-low-commission"
                  className="font-normal text-gray-700"
                >
                  Hotel (Low commission for one time)
                </option>
                <option
                  value="bakery-low-commission"
                  className="font-normal text-gray-700"
                >
                  Bakery (low commission for one time)
                </option>
                <option
                  value="my-family-festival-2"
                  className="font-normal text-gray-700"
                >
                  My family festival 2%
                </option>
                <option
                  value="marriage-event-2"
                  className="font-normal text-gray-700"
                >
                  Marriage event 2%
                </option>
                <option
                  value="temple-festival-1"
                  className="font-normal text-gray-700"
                >
                  Temple festival 1%
                </option>
              </optgroup>
            </select>
          </div>

          <div>
            <input
              type="text"
              id="location"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-b-2 border-orange-200 bg-gradient-to-r from-yellow-25 to-orange-25 focus:border-blue-400 focus:bg-gradient-to-r focus:from-blue-25 focus:to-yellow-25 outline-none transition-all duration-200 rounded-t-lg"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 via-yellow-500 to-blue-500 text-white py-4 px-6 rounded-lg hover:from-orange-600 hover:via-yellow-600 hover:to-blue-600 focus:ring-4 focus:ring-orange-300 font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl mt-6"
          >
            {current}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Need help?{' '}
            <span className="text-blue-600 hover:text-orange-500 font-semibold cursor-pointer transition-colors">
              Contact Support
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;