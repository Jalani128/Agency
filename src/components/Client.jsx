import React from 'react'
import { motion } from 'framer-motion';

const Client = () => {

  const clients = ['NVIDA', 'ADIDS', 'TESLA', 'GOOGLE', 'MICROSOFT'];

  // Animation Variants
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.3
      }
    }
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" }}
  }

  return (
    <div className='py-16 relative z-10'>
      <div className='container max-auto px-6'>
        <p className='text-center text-gray-400 uppercase tracking-widest text-sm mb-10'>
          Trusted by innovative companies worldwide:
        </p>
        <motion.div className='flex flex-wrap justify-center items-center gap-12 md:gap-20'
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false }}
        >
          {clients.map((client, index) => (
            <motion.div
              key={index}
              className='text-gray-400 h-8 text-xl font-bold'
              variants={itemVariants}
            >
              {client}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Client