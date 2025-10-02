import React from 'react';
import { motion } from 'framer-motion';

export const AnimatedSection = ({ children, className = "", delay = 0 }) => {
  const fadeInUp = {
    initial: { 
      opacity: 0, 
      y: 60 
    },
    whileInView: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        delay: delay,
        ease: "easeOut"
      }
    },
    viewport: { 
      once: true, 
      amount: 0.3 
    }
  };

  return (
    <motion.div
      className={className}
      {...fadeInUp}
    >
      {children}
    </motion.div>
  );
};

export const FadeInLeft = ({ children, className = "", delay = 0 }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ 
        opacity: 1, 
        x: 0,
        transition: {
          duration: 0.6,
          delay: delay,
          ease: "easeOut"
        }
      }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

export const FadeInRight = ({ children, className = "", delay = 0 }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ 
        opacity: 1, 
        x: 0,
        transition: {
          duration: 0.6,
          delay: delay,
          ease: "easeOut"
        }
      }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

export const ScaleOnHover = ({ children, className = "", scale = 1.05 }) => {
  return (
    <motion.div
      className={className}
      whileHover={{ 
        scale: scale,
        transition: { duration: 0.2, ease: "easeOut" }
      }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerContainer = ({ children, className = "", staggerDelay = 0.1 }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.2
      }
    }
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({ children, className = "" }) => {
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      className={className}
      variants={item}
    >
      {children}
    </motion.div>
  );
};