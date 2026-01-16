import React from 'react'
import { motion } from 'framer-motion'
import { FaBehance, FaDribbble, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  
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
    show: {
      opacity: 1, y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  }

  return (
    <motion.div className='bg-black bg-opacity-50'
    variants={containerVariants}
    initial = "hidden"
    whileInView="show"
    viewport={{once:false, amount:0.2}}
    >
      <div className='max-w-5xl mx-auto px-6'>
          <motion.div 
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12'
          variants={itemVariants}
          >
            <div className='lg:cal-span-2'>
              <motion.a 
              className='text-3xl font-extrabold mb-6 inline-block gradient-text mt-5'
              variants={itemVariants}
              >
                 DIgIIO
              </motion.a>

              <motion.p className='text-gray-400 mb-6' variants={itemVariants}>
                Pushing the boundaries of digital Innovation to create transformative experiences.
              </motion.p>

              <motion.div className='flex space-x-4' variants={itemVariants}>
                <a href="#" className='text-gray-400 hover:text-primary transition'>
                  <FaTwitter />
                </a>
                <a href="#" className='text-gray-400 hover:text-primary transition'>
                  <FaLinkedin />
                </a>
                <a href="#" className='text-gray-400 hover:text-primary transition'>
                  <FaDribbble />
                </a>
                <a href="#" className='text-gray-400 hover:text-primary transition'>
                  <FaBehance />
                </a>
                <a href="#" className='text-gray-400 hover:text-primary transition'>
                  <FaInstagram />
                </a>
              </motion.div>
            </div>
          {/* Service */}
          <motion.div>
            <h3 className='text-lg font-bold mb-6 mt-6'>Services</h3>
           <ul className='space-y-3'>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>3D Visualization</a>
            </li>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>AI integration</a>
            </li>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>Web3 Development</a>
            </li>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>Immersive Apps</a>
            </li>
          </ul>
          </motion.div>

          {/* Company */}
          <motion.div>
            <h3 className='text-lg font-bold mb-6 mt-6'>Company</h3>
           <ul className='space-y-3'>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>About Us</a>
            </li>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>Our Team</a>
            </li>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>Careers</a>
            </li>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>Blog</a>
            </li>
          </ul>
          </motion.div>

          {/* Legal section */}
          <motion.div>
            <h3 className='text-lg font-bold mb-6 mt-6'>Legal</h3>
           <ul className='space-y-3'>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>Privacy Policy</a>
            </li>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>Terms of Services</a>
            </li>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>Cookie Policy</a>
            </li>
            <li>
              <a href="#" className='text-gray-400 hover:text-primary transition'>GDPR</a>
            </li>
          </ul>
          </motion.div>

          </motion.div>


          <motion.div className='border-t border-gray-800 mt-10 pt-5 flex flex-col md:flex-row justify-between items-center pb-5' variants={itemVariants}>
            <p className='text-gray-500 mb-4 md:mb-0'>@ 2026 Digiio Digital.All rights reserved.</p>
            <div>
              <a href="#" className='text-gray-500 hover:text-primary transition text-sm mr-6'>Privacy Policy</a>
              <a href="#" className='text-gray-500 hover:text-primary transition text-sm mr-6'>Terms of Service</a>
            </div>
          </motion.div>

      </div>
    </motion.div>
  )
}

export default Footer