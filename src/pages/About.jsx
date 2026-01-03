import React from "react";
import { motion } from "framer-motion";

const About = () => {
  const lineVariant = {
    hidden: { y: -20, opacity: 0 },
    visible: (i) => ({
      y: 0,
      opacity: 1,
      transition: { delay: i * 0.2, duration: 0.6 },
    }),
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
     <div className="w-full max-w-4xl sm:w-[95%] md:w-auto bg-black/60 backdrop-blur-lg rounded-2xl p-6 sm:p-10 text-white shadow-xl">

        {/* TITLE */}
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-8 text-center"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          About Balance Buddy
        </motion.h1>

        {/* ABOUT APP */}
        <section className="mb-8">
          <motion.h2
            className="text-2xl font-semibold mb-3 text-purple-300"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            About This Application
          </motion.h2>
          {[
            "Balance Buddy is a modern React-based web application developed to solve a real-world financial management problem.",
            "Many individuals struggle to understand their income, expenses, and overall financial position.",
            "This application simplifies that process by transforming user-provided financial data into structured and meaningful financial statements.",
          ].map((line, index) => (
            <motion.p
              key={index}
              className="leading-relaxed text-gray-200"
              custom={index}
              variants={lineVariant}
              initial="hidden"
              animate="visible"
            >
              {line}
            </motion.p>
          ))}
        </section>

        {/* FUNCTIONALITY */}
        <section className="mb-8">
          <motion.h2
            className="text-2xl font-semibold mb-3 text-purple-300"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            Core Functionality
          </motion.h2>
          <ul className="list-disc list-inside space-y-2 text-gray-200">
            {[
              "Users can enter income, expenses, assets, and liabilities",
              "Automatically generates an Income Statement",
              "Automatically generates a Balance Sheet",
              "Displays data in a clear and readable format",
              "Responsive design for desktop and mobile devices",
            ].map((line, index) => (
              <motion.li
                key={index}
                custom={index}
                variants={lineVariant}
                initial="hidden"
                animate="visible"
              >
                {line}
              </motion.li>
            ))}
          </ul>
        </section>

        {/* BENEFITS */}
        <section className="mb-8">
          <motion.h2
            className="text-2xl font-semibold mb-3 text-purple-300"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            Benefits
          </motion.h2>
          <ul className="list-disc list-inside space-y-2 text-gray-200">
            {[
              "Clear overview of financial performance",
              "Better understanding of financial health",
              "No manual calculations required",
              "User-friendly interface for beginners",
              "Practical use of real-world accounting concepts",
            ].map((line, index) => (
              <motion.li
                key={index}
                custom={index}
                variants={lineVariant}
                initial="hidden"
                animate="visible"
              >
                {line}
              </motion.li>
            ))}
          </ul>
        </section>

        {/* DEVELOPER */}
        <section>
          <motion.h2
            className="text-2xl font-semibold mb-3 text-purple-300"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            About the Developer
          </motion.h2>
          {[

            <>
      My name is <strong   className="text-purple-400">Umm e Rabab Nadeem Soomro</strong>, and I am a React Web Developer.
    </>,
           
            "I built this application as a practical project to enhance my skills while solving a real-world problem.",
            "This project demonstrates my understanding of React fundamentals, component-based architecture, routing, UI/UX principles, and real-world application development.",
          ].map((line, index) => (
            <motion.p
              key={index}
              className="leading-relaxed text-gray-200"
              custom={index}
              variants={lineVariant}
              initial="hidden"
              animate="visible"
            >
              {line}
            </motion.p>
          ))}
        </section>

      </div>
    </div>
  );
};

export default About;
