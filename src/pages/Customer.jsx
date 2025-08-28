import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Menu from '../components/Menu';

const CustomerCareService = ({showMenu,setShowMenu}) => {
  const [activeTab, setActiveTab] = useState('support');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: '',
    priority: 'medium',
    message: ''
  });
  const [searchQuery, setSearchQuery] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Support ticket submitted:', formData);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      category: '',
      priority: 'medium',
      message: ''
    });
    alert('Support ticket submitted successfully!');
  };

  const faqData = [
    {
      question: 'How do I create a new account?',
      answer: 'To create a new account, click on the "Sign Up" button and fill in your details including store name, contact information, and category selection.'
    },
    {
      question: 'What are the different commission categories?',
      answer: 'We offer three types: Non-commission (standard retail, hotel, bakery, festivals), Commission (broker, agent), and Low Commission (time-limited offers with reduced rates).'
    },
    {
      question: 'How do I update my business information?',
      answer: 'You can update your business information by logging into your account and navigating to the "Profile" section where you can edit your store details.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, bank transfers, and digital payment methods like UPI, PayPal, and Razorpay.'
    },
    {
      question: 'How long does it take to process my application?',
      answer: 'Application processing typically takes 2-3 business days. You will receive an email confirmation once your account is approved.'
    }
  ];

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email Support',
      detail: 'support@company.com',
      description: 'Get help via email within 24 hours'
    },
    {
      icon: '📞',
      title: 'Phone Support',
      detail: '+1 (555) 123-4567',
      description: 'Call us Mon-Fri, 9 AM - 6 PM'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      detail: 'Available Now',
      description: 'Chat with our support team instantly'
    },
    {
      icon: '📍',
      title: 'Office Address',
      detail: '123 Business Street, City',
      description: 'Visit our office for in-person support'
    }
  ];

  const filteredFAQs = faqData.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-blue-100 w-full">
        {!showMenu && <Navbar showMenu={showMenu} setShowMenu={setShowMenu} />}
        {showMenu && <Menu showMenu={showMenu} setShowMenu={setShowMenu} />}
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-40 h-40 bg-orange-200 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute top-40 right-32 w-32 h-32 bg-blue-200 rounded-full opacity-15 animate-bounce"></div>
        <div className="absolute bottom-32 left-40 w-36 h-36 bg-yellow-200 rounded-full opacity-12 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-orange-300 rounded-full opacity-20"></div>
      </div>

      <header className="relative bg-gradient-to-r from-white to-orange-50 border-b-4 border-orange-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 via-blue-600 to-yellow-600 bg-clip-text text-transparent">
            Customer Care Service
          </h1>
          <p className="text-gray-600 mt-2">We're here to help you with any questions or concerns</p>
        </div>
      </header>

      <nav className="relative bg-white border-b-2 border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'support', label: 'Submit Ticket' },
              { id: 'faq', label: 'FAQ' },
              { id: 'contact', label: 'Contact Info' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-4 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-orange-400 text-orange-600 bg-gradient-to-t from-orange-50 to-transparent'
                    : 'border-transparent text-gray-500 hover:text-orange-600 hover:border-orange-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'support' && (
          <div className="max-w-[90%]">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent mb-6">
              Submit a Support Ticket
            </h2>
            <form onSubmit={handleSubmit} className="bg-white border-4 border-orange-300 rounded-2xl p-6 space-y-6 shadow-xl">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-blue-800 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border-2 border-orange-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-colors bg-gradient-to-r from-white to-yellow-50"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-blue-800 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border-2 border-orange-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-colors bg-gradient-to-r from-white to-yellow-50"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-blue-800 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-orange-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-colors bg-gradient-to-r from-white to-yellow-50"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-orange-800 mb-2">
                    Issue Category *
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border-2 border-blue-300 rounded-md focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none transition-colors bg-gradient-to-r from-white to-blue-50 cursor-pointer"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="account">Account Issues</option>
                    <option value="billing">Billing & Payments</option>
                    <option value="technical">Technical Support</option>
                    <option value="commission">Commission Questions</option>
                    <option value="general">General Inquiry</option>
                    <option value="bug">Bug Report</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="priority" className="block text-sm font-medium text-orange-800 mb-2">
                    Priority Level *
                  </label>
                  <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border-2 border-blue-300 rounded-md focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none transition-colors bg-gradient-to-r from-white to-blue-50 cursor-pointer"
                    required
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-yellow-800 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-yellow-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-colors bg-gradient-to-r from-white to-yellow-50"
                  placeholder="Brief description of your issue"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-yellow-800 mb-2">
                  Detailed Description *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-yellow-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-colors resize-vertical bg-gradient-to-r from-white to-yellow-50"
                  placeholder="Please provide detailed information about your issue..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 via-yellow-500 to-blue-500 text-white py-3 px-6 rounded-md hover:from-orange-600 hover:via-yellow-600 hover:to-blue-600 focus:ring-4 focus:ring-orange-300 font-medium transition-all duration-200 transform hover:-translate-y-0.5"
              >
                Submit Support Ticket
              </button>
            </form>
          </div>
        )}

        {activeTab === 'faq' && (
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent mb-6">
              Frequently Asked Questions
            </h2>
            
            <div className="mb-8">
              <label htmlFor="search" className="block text-sm font-medium text-blue-800 mb-2">
                Search FAQs
              </label>
              <input
                type="text"
                id="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full max-w-md px-4 py-2 border-2 border-orange-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-colors bg-gradient-to-r from-white to-orange-50"
                placeholder="Search for answers..."
              />
            </div>

            <div className="space-y-4">
              {filteredFAQs.length > 0 ? (
                filteredFAQs.map((faq, index) => (
                  <div key={index} className="bg-white border-2 border-yellow-300 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-200 hover:border-orange-400">
                    <h3 className="text-lg font-semibold text-orange-700 mb-3">{faq.question}</h3>
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No FAQs found matching your search.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-yellow-600 to-blue-600 bg-clip-text text-transparent mb-6">
              Contact Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactInfo.map((contact, index) => {
                const gradients = [
                  'from-orange-400 to-yellow-400',
                  'from-blue-400 to-orange-400',
                  'from-yellow-400 to-blue-400',
                  'from-orange-400 to-blue-400'
                ];
                return (
                  <div key={index} className={`bg-gradient-to-br ${gradients[index % 4]} border-2 border-white rounded-lg p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}>
                    <div className="flex items-start space-x-4">
                      <div className="text-2xl bg-white p-2 rounded-full">{contact.icon}</div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-1">{contact.title}</h3>
                        <p className="text-white font-medium mb-1">{contact.detail}</p>
                        <p className="text-white opacity-90 text-sm">{contact.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 bg-gradient-to-r from-orange-100 via-yellow-100 to-blue-100 border-2 border-orange-300 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-800 mb-4">Business Hours</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded border border-orange-200">
                  <p className="text-orange-700 font-medium">Monday - Friday</p>
                  <p className="text-gray-600">9:00 AM - 6:00 PM</p>
                </div>
                <div className="bg-white p-3 rounded border border-blue-200">
                  <p className="text-blue-700 font-medium">Saturday</p>
                  <p className="text-gray-600">10:00 AM - 4:00 PM</p>
                </div>
                <div className="bg-white p-3 rounded border border-yellow-200">
                  <p className="text-yellow-700 font-medium">Sunday</p>
                  <p className="text-gray-600">Closed</p>
                </div>
                <div className="bg-white p-3 rounded border border-orange-200">
                  <p className="text-orange-700 font-medium">Emergency Support</p>
                  <p className="text-gray-600">24/7 via Email</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="relative bg-gradient-to-r from-white to-blue-50 border-t-2 border-orange-300 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600">
              Need immediate assistance? Contact us at{' '}
              <a href="mailto:support@company.com" className="text-orange-600 hover:text-blue-600 font-medium hover:underline transition-colors">
                support@company.com
              </a>{' '}
              or call{' '}
              <a href="tel:+15551234567" className="text-blue-600 hover:text-orange-600 font-medium hover:underline transition-colors">
                +1 (555) 123-4567
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CustomerCareService;