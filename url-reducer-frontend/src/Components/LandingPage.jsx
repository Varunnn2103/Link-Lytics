import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiZap, FiLink, FiCpu } from "react-icons/fi"; // Using new icons
import { useStoreContext } from "../contextApi/ContextApi";

// Note: Ensure your imported Card component is styled like the cards in the updated AboutPage for consistency.
import Card from "./Card"; 

// Feature data for the bottom section
const features = [
  {
    icon: <FiZap className="text-3xl text-blue-500" />,
    title: "Zero-Friction Shortening",
    desc: "Experience the fastest way to create custom, branded links. Our intuitive interface ensures you can shorten URLs without any hassle.",
  },
  {
    icon: <FiArrowRight className="text-3xl text-teal-500" />,
    title: "Real-Time Deep Analytics",
    desc: "Move beyond simple clicks. Track geographical data, conversion funnels, and referral sources to optimize your marketing strategies instantly.",
  },
  {
    icon: <FiLink className="text-3xl text-purple-500" />,
    title: "Branding & Custom Domains",
    desc: "Connect your own domain and customize every short link, building trust and maintaining brand consistency across all digital channels.",
  },
  {
    icon: <FiCpu className="text-3xl text-orange-500" />,
    title: "Smart Link Routing",
    desc: "Future-proof your links by implementing A/B testing or device-specific redirects, managed effortlessly from your centralized dashboard.",
  },
];


const LandingPage = () => {
  const navigate = useNavigate();
  const { token } = useStoreContext(); // Uncomment if needed

  const handleCTA = (path) => {
      // Logic to check token and redirect
      // if (token) {
      //     navigate("/dashboard");
      // } else {
      //     navigate("/register"); // Or path
      // }
      navigate(path);
  };
  
  // Framer Motion variants for cleaner code
  const headerVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } },
  };


  return (
    // Use a clean, light background for the landing page body
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-900 pt-10">
      <div className="container mx-auto lg:px-14 sm:px-8 px-4">

        {/* --- Hero Section --- */}
        <div className="lg:flex-row flex-col lg:py-16 pt-10 pb-16 lg:gap-12 gap-10 flex justify-between items-center">
          
          {/* Text Content */}
          <div className="flex-1 lg:text-left text-center">
            <motion.h1
              variants={headerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="font-extrabold text-gray-900 md:text-6xl sm:text-5xl text-4xl leading-tight lg:w-full md:w-[90%] w-full mx-auto"
            >
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500 block">
                 Linklytics: Links, Evolved. 
              </span>
              Shorten, Brand, Track, Optimize.
            </motion.h1>
            
            <p className="text-gray-600 text-lg my-6 lg:w-[90%] w-full mx-auto lg:mx-0">
              Linklytics streamlines the process of URL shortening, giving you the power to generate **custom, high-performance links** and gain deep analytics instantly.
            </p>
            
            {/* Call To Action Buttons */}
            <div className="flex justify-center lg:justify-start items-center gap-4 mt-8">
              <motion.button
                variants={buttonVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                onClick={() => handleCTA("/register")}
                // Primary CTA: Gradient button
                className="bg-linear-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:cursor-pointer hover:to-cyan-600 w-48 text-white font-bold rounded-lg py-3 shadow-lg flex items-center justify-center transition duration-300"
              >
                Start for Free
                <FiArrowRight className="ml-2" />
              </motion.button>
              
              <motion.button
                variants={buttonVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                onClick={() => handleCTA("/about")}
                // Secondary CTA: Outline button
                className="border border-gray-400 w-48 text-gray-700 font-semibold rounded-lg py-3 hover:bg-gray-200 transition duration-300"
              >
                Learn More
              </motion.button>
            </div>
          </div>
          
          {/* Image Placeholder */}
          <div className="flex-1 flex justify-center w-full">
            <motion.img
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:w-full w-[400px] object-cover "
              src="/Images/img2.png" 
              alt="Linklytics Dashboard Preview"
            />
             
          </div>
        </div>
        
        {/* --- Features Grid Section --- */}
        <div className="pt-12 pb-16 bg-white rounded-xl shadow-xl">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-gray-900 font-extrabold lg:w-[60%] md:w-[70%] sm:w-[80%] mx-auto text-4xl text-center mb-10"
          >
            Powering smart links for teams across the globe
          </motion.p>
          
          <div className="pt-4 grid lg:gap-8 gap-6 xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 px-8">
            {features.map((feature, index) => (
               <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
               >
                 {/* Replicating the Card structure from the AboutPage */}
                 <div className="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-1 border-t-4 border-blue-500/50 h-full">
                    <div className="mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-500 text-sm">{feature.desc}</p>
                 </div>
               </motion.div>
            ))}
          </div>
        </div>
        
        {/* You might want a final CTA section here */}
        <div className="py-16">
          {/* ... */}
        </div>
      </div>
    </div>
  );
};

export default LandingPage;