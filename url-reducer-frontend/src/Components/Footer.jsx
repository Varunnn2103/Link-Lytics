import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
// Using the "Fi" set (Feather Icons) for a cleaner, modern look, aligning with the AboutPage update
import { FiLink, FiTwitter, FiFacebook, FiInstagram, FiLinkedin, FiGithub } from "react-icons/fi"; 

// Define navigation links for the footer columns
const footerLinks = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Custom Domains", "Analytics", "QR Codes"],
  },
  {
    title: "Company",
    links: ["About Us", "Contact", "Careers", "Blog", "Partners"],
  },
  {
    title: "Resources",
    links: ["Help Center", "API Documentation", "Security", "Terms of Service", "Privacy Policy"],
  },
];

const Footer = () => {
  return (
    // Modern Footer: Use a dark background and a subtle top border/shadow for visual separation
    <footer className="bg-gray-800 dark:bg-gray-900 text-gray-300 border-t border-gray-700 dark:border-gray-800 py-12 lg:py-16 relative z-40">
      
      <div className="container mx-auto px-6 lg:px-14">
        
        {/* Top Section: Logo and Main Links */}
        <div className="flex flex-col lg:flex-row justify-between pb-8 lg:pb-12 border-b border-gray-700/50 gap-10">
          
          {/* Logo/Branding Column */}
          <div className="lg:w-1/4">
            <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-300 mb-2 flex items-center">
              <FiLink className="mr-2" size={30} />
              Linklytics
            </h2>
            <p className="text-sm text-gray-400 mt-2">
              The command center for your link intelligence. Shorten, brand, and track with precision.
            </p>
          </div>

          {/* Navigation Columns (Responsive Grid) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12 lg:w-3/4">
            {footerLinks.map((column, index) => (
              <div key={index}>
                <h3 className="text-lg font-semibold text-white mb-4 border-b border-blue-400/30 pb-1 w-fit">
                  {column.title}
                </h3>
                <ul className="space-y-3">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a 
                        href={`#${link.toLowerCase().replace(/\s/g, '-')}`} 
                        className="text-sm text-gray-400 hover:text-blue-400 transition duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section: Copyright and Social Icons */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p className="order-2 md:order-1 mt-6 md:mt-0">
            &copy; {new Date().getFullYear()} Linklytics. All rights reserved to Varun Kalyadapu.
          </p>

          <div className="flex justify-center space-x-6 mb-6">
            {[ FiInstagram, FiLinkedin, FiGithub].map((Icon, index) => (
              <a
                key={index}
                href={
                  Icon === FiLinkedin ? "https://www.linkedin.com/in/varunkalyadapu/" :
                    Icon === FiGithub ? "https://github.com/Varunnn2103" :
                    Icon === FiInstagram ? "https://www.instagram.com/varunnnwtf/" :
                      // Placeholder for others, update these with your actual links
                      "#"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition duration-300"
                aria-label={Icon.name.replace('Fi', '')}
              >
                <Icon size={30} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;