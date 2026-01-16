import React from 'react'
import { motion } from 'framer-motion'


const CTA = () => {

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
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, 
      transition: { duration: 0.8, ease: "easeOut" }
    }
  }

  return (
    <motion.div 
    className='py-28 relative'
    variants={containerVariants}
    initial = "hidden"
    whileInView="show"
    viewport={{once:false, amount:0.3}}
    >
      <div className='max-w-5xl mx-auto px-6 text-center'>
        <motion.div variants={itemVariants} className='glass-card rounded-3xl p-16'>
          <motion.span variants={itemVariants}  className='text-primary font-bold uppercase tracking-widest'>
            Ready to Begin?
          </motion.span>
          <motion.h2 variants={itemVariants}  className='text-4xl md:text-5xl font-extrabold mt-4 mb-6 max-w-3xl mx-auto'>
            Let's Build Something Extraordinary Together
          </motion.h2>
          <motion.p variants={itemVariants}  className='text-xl text-gray-300 mb-10 max-w-2xl mx-auto'>
            Schedule a consultation with our team to discuss your project vision and requirements.
          </motion.p>
          <motion.a variants={itemVariants}  className='inline-block bg-primary text-dark px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-80 transition'>
            Get in Touch
          </motion.a>
        </motion.div>

      </div>
      
    </motion.div>
  )
}

export default CTA