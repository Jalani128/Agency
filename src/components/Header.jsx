import React, { useState } from 'react'
import { motion } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';


const Header = ({isDardMode, toggleTheme}) => {
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);

  }

  const navItems = ['Home', 'Services', 'Work', 'About', 'Contact'];
  
  return (
    <motion.div
    initial={{y: -80, opacity: 0}}
    animate={{opacity: 1, y:0}}
    transition={{duration: 0.8, ease:"easeOut"}}
    className='fixed w-full px-6 py-6 flex justify-between items-center backdrop-blur-3xl z-50'>
      {/* logo */}
      <motion.a 
      href='#'
      className='text-3xl font-extrabold'
      whileHover={{scale: 1.05}}
      transition={{type:"spring", stiffness:200}}>
        <span className="gradient-text">DIGIIO</span>
      </motion.a>

      {/* Moblie menu navigation */}
        {isMenuOpen && (
          <motion.div
          initial={{x: '100%'}}
          animate={{x: 0}}
          transition={{duration: 0.5, ease:"easeInOut"}}
          className='fixed inset-0 h-screen w-screen flex flex-col items-center justify-center bg-dark/70 backdrop-blur-xl lg:hidden'>
            <div className='flex flex-col items-center justify-center h-full'>
              {navItems.map((nav, index) => (
                <React.Fragment key={index}>
                  <motion.a
                  href={nav === "Home" ? "#" : `#${nav.toLowerCase()}`}
                  className='text-2xl font-semibold hover:text-primary transition py-3'
                  onClick={handleMenuToggle}
                  whileHover={{scale: 1.1 }}>
                    {nav}
                  </motion.a>
                  {nav === 'Contact' && (
                    <motion.a
                    href='#contact'
                    className='bg-primary text-dark px-8 py-3 rounded-full font-bold hover:bg-opacity-80 transition mt-4'
                    whileHover={{scale: 1.1}}
                    onClick={handleMenuToggle}
                    >
                      Get Started
                    </motion.a>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Close icon/button */}
            <motion.button
                 className='absolute top-6 right-6 text-3xl cursor-pointer'
                 whileTap={{scale:0.8}}
                  onClick={handleMenuToggle}
            >
              <X />
            </motion.button>
              


          </motion.div>
        )}

      {/* Desktop Menu */}
      <div className='hidden lg:flex lg:flex-1 lg:justify-center lg:items-center lg:space-x-12'>
      {navItems.map((nav, index) => (
        <motion.a
        key={index}
        href={nav === "Home" ? "#" : `#${nav.toLowerCase()}`}
         className='text-lg font-medium hover:text-primary transition py-3'
         whileHover={{scale: 1.01, y:-10 }}>
          {nav}
        </motion.a>
      ))}
      <motion.a 
      href='#contact'
      className='bg-primary text-dark px-8 py-2 rounded-full font-bold hover:bg-opacity-80 transition mt-4 lg:mt-0 hover:-translate-y-1 duration-300'
      whileHover={{scale: 1.1}}
      >
        Get Started
      </motion.a>
      </div>


      {/* Right Side - Theme Toggle  control*/}
      <div className='flex items-center space-x-5'>
        {/* Theme toggle button */}
        <motion.button 
        whileTap={{rotate:360, scale:0.8}}
        transition={{duration:0.4}}
        className='text-2xl cursor-pointer'
        onClick={toggleTheme}
        >
          {isDardMode ? <Sun /> : <Moon />}
        </motion.button>

        {/* mobile menu button */}
        <motion.button className='lg:hidden focus:outline-none text-2xl' 
        onClick={handleMenuToggle}
        whileTap={{scale:0.8}}>
           <Menu />
        </motion.button>
      </div>
      

    </motion.div>
  )
}

export default Header