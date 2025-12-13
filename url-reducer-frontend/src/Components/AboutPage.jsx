import React from 'react';
// Updated icon imports for a slightly more modern look (e.g., using 'Fi' or 'Io5' from react-icons)
import { FiLink, FiShare2, FiEdit, FiBarChart2, FiCpu, FiFeather } from 'react-icons/fi';

const AboutPage = () => {
  // Define a modern, trendy color palette
  const accentColor = 'bg-blue-600'; // Primary accent
  const darkAccent = 'bg-gray-800'; // Background/card color
  const textColor = 'text-gray-100';

  // Define feature data for easier mapping and clean JSX
  const features = [
    {
      icon: <FiLink className="text-4xl text-cyan-400" />,
      title: "Zero-Friction Shortening",
      description: "Experience the fastest way to create custom, branded links. Our sleek, zero-friction interface gets you from a long URL to a short link in a single, satisfying click.",
    },
    {
      icon: <FiBarChart2 className="text-4xl text-teal-400" />,
      title: "Real-Time Deep Analytics",
      description: "Move beyond simple click counts. Gain real-time insights into audience engagement, device types, conversion funnels, and geo-data to truly optimize your content strategy.",
    },
    {
      icon: <FiFeather className="text-4xl text-purple-400" />,
      title: "Custom Domain & Branding",
      description: "Elevate your brand. Connect your own domain (e.g., brand.link) and customize every short link, building trust and maintaining brand consistency across all channels.",
    },
    {
      icon: <FiCpu className="text-4xl text-orange-400" />,
      title: "Smart Link Routing (NEW)",
      description: "Future-proof your links. Implement A/B testing, time-based redirects, or device-specific routing—all managed effortlessly from your centralized dashboard.",
    },
  ];

  return (
    // Use a slightly darker background for a modern feel
    <div className="min-h-[calc(100vh-64px)] p-4 lg:p-14 sm:p-8 bg-gray-50"> 
      <div className="w-full py-10">
        
        {/* Main Header Section */}
        <div className="mb-10 text-center lg:text-left">
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
            Linklytics: <span className="inline-block bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-cyan-500">Links, Evolved.</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 xl:w-[60%] lg:w-[70%] w-full mx-auto lg:mx-0">
            Linklytics isn't just a URL shortener—it's your command center for **link intelligence**. We provide the tools to shorten, brand, track, and optimize every interaction.
          </p>
        </div>

        {/* Features Grid - Trendy, card-based layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border-t-4 border-blue-500/50"
            >
              <div className="mb-4">
                {feature.icon}
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h2>
              <p className="text-gray-500 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Call to Action Section - Adds energy */}
        <div className="mt-16 p-8 rounded-xl bg-gray-900 text-center shadow-2xl">
            <h3 className="text-3xl font-bold text-white mb-3">Ready to Unlock Your Link's Potential?</h3>
            <p className="text-gray-400 mb-6">Join the thousands of marketers and creators optimizing their outreach with Linklytics.</p>
            <button className="px-8 py-3 font-semibold text-white rounded-full bg-linear-to-r from-blue-500 to-cyan-400 hover:cursor-pointer hover:from-blue-600 hover:to-cyan-500 transition duration-300 shadow-md hover:shadow-xl">
                Start Shortening for Free
            </button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;