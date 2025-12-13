import React from 'react';
import { FiClock, FiCode, FiSend, FiLink } from 'react-icons/fi'; // Icons for visual appeal

const PricingPage = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-900 text-white flex items-center justify-center py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        
        {/* Header Section */}
        <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-300 mb-4 sm:text-6xl">
          Pricing Plans
        </h2>
        <p className="text-xl text-gray-400 mb-12 sm:text-2xl">
          We're finalizing the details to offer you the best value for advanced link analytics.
        </p>

        {/* Status Box (The main message) */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-8 sm:p-12 shadow-2xl transition-all duration-500 hover:shadow-cyan-500/30">
          <FiClock className="text-cyan-400 mx-auto text-6xl mb-6 animate-pulse" />
          <h3 className="text-3xl font-bold mb-4">
            We Are Working On It!
          </h3>
          <p className="text-gray-300 text-lg leading-relaxed">
            Thank you for your interest in Linklytics Pro features! Our team is hard at work fine-tuning our pricing tiers and advanced features to ensure they meet all your needs.
          </p>
          <p className="text-gray-300 text-lg mt-3">
            **You will get the full pricing details and feature matrix soon.**
          </p>
          
          <div className="mt-8 flex justify-center space-x-6 text-gray-400">
            <div className="flex items-center space-x-2">
              <FiLink className="text-blue-400" />
              <span>Short Links</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiSend className="text-blue-400" />
              <span>Analytics</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiCode className="text-blue-400" />
              <span>Custom Domains</span>
            </div>
          </div>
        </div>

        {/* CTA or Follow-up */}
        <div className="mt-12">
            <p className="text-gray-400 text-base">
                In the meantime, you can use our free tier to start shortening and tracking your URLs.
            </p>
            {/* Replace /register with your actual path for the main link shortener page if different */}
            <a href="/register" className="inline-block mt-4 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-500 transition duration-300">
                Start Shortening URLs Now
            </a>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;