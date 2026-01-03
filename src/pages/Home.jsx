import React from "react";
import { motion } from "framer-motion";

const Home = () => {
  const line1 = "See Where Your Money";
  const line2 = "Really Goes.";
  const subtitle = "From Pennies to Prosperity, Chart Your Path.";

  return (
    <div className="flex flex-col justify-center items-center h-[80vh] text-center px-4">
      {/* BOLD HEADING – 2 LINES */}
      <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0, duration: 0.6 }}
        >
          {line1}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {line2}
        </motion.div>
      </h1>

      {/* SUBTITLE */}
      <motion.p
        className="text-lg md:text-xl opacity-90 max-w-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        {subtitle}
      </motion.p>
    </div>
  );
};

export default Home;
