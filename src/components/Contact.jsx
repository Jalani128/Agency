import React, { useState } from 'react'
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'
import { motion } from 'framer-motion'

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("form subitted", formData);
    alert("Thank you for your message! we well get back to you soon.")
    setFormData({
      name: "",
      email: "",
      service: "",
      message: ""
    });
  }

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
    <motion.div
      id='contact'
      className='py-28 relative'
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.2 }}
    >
      <div className='max-w-5xl mx-auto px-6'>
        <div className='flex flex-col lg:flex-row'>
          {/* Left info section */}
          <motion.div variants={itemVariants} className='lg:w-1/2 md:16 lg:mb-0 lg:pr-12'>
            <motion.span variants={itemVariants} className='text-primary font-bold uppercase tracking-widest text-sm'>
              Contact Us
            </motion.span>

            <motion.h2 variants={itemVariants} className='text-4xl md:text-5xl font-extrabold mt-4 mb-6'>
              Get In Touch
            </motion.h2>

            <motion.p variants={itemVariants} className='text-base text-gray-300 mb-10'>
              Have a project in mind or want to learn more about our Service?
              Reach out to our team.
            </motion.p>

            <motion.div variants={itemVariants} className='space-y-8'>
              <motion.div variants={itemVariants} className='flex items-center'>
                <div className='bg-primary/20 bg-opacityh-20 p-4 rounded-xl mr-6'>
                  <FaMapMarkerAlt className='text-primary text-xl' />
                </div>
                <div>
                  <h4 variants={itemVariants} className='font-blod text-xl mb-2'>Our Headquarter</h4>
                  <p variants={itemVariants} className='text-gray-400'>Innovation District, 250 new delhi</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className='flex items-center'>
                <div className='bg-primary/20 bg-opacityh-20 p-4 rounded-xl mr-6'>
                  <FaEnvelope className='text-primary text-xl' />
                </div>
                <div>
                  <h4 className='font-blod text-xl mb-2'>Email Us</h4>
                  <p className='text-gray-400'>contact@digiio.com <br />
                    support@digiio.com</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className='flex items-center'>
                <div className='bg-primary/20 bg-opacityh-20 p-4 rounded-xl mr-6'>
                  <FaPhoneAlt className='text-primary text-xl' />
                </div>
                <div>
                  <h4 className='font-blod text-xl mb-2'>Call Us</h4>
                  <p className='text-gray-400'>+92 123-789-0123<br />
                    9am-6pm PST </p>
                </div>
              </motion.div>

            </motion.div>
          </motion.div>

          {/* Right side form */}
          <motion.form variants={itemVariants} className='lg:w-1/2 glass-card p-10 rounded-2xl'
            onSubmit={handleSubmit}
          >
            <motion.div variants={itemVariants} className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-6'>
              <div>
                <label variants={itemVariants} htmlFor="name" className='block text-gray-300 font-medium mb-2'>Your Name</label>
                <input variants={itemVariants}
                  id='name'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  className='w-full bg-dark border border-gray-700 px-5 py-3 rounded-lg focus:outline-none placeholder:text-sm'
                  placeholder='Enter your name'
                  type="text" />
              </div>

              <div>
                <label variants={itemVariants} htmlFor="email" className='block text-gray-300 font-medium mb-2'>Email Address</label>
                <input variants={itemVariants}
                  id='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  className='w-full bg-dark border border-gray-700 px-5 py-3 rounded-lg focus:outline-none placeholder:text-sm'
                  placeholder='Enter your email'
                  type="email" />
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className='mb-6'>
              <label variants={itemVariants} htmlFor="service" className='block font-medium text-gray-300 mb-2'
              >Service Intersted In</label>
              <select
                name="service"
                id="service"
                value={formData.service}
                onChange={handleChange}
                className='w-full bg-dark border border-gray-700 px-5 py-3
                rounded-lg focus:outline-none focus:ring-2 focus:ring-primary
                focus:border-transparent text-sm'
              >
                <option value="">Select a Service</option>
                <option value="3d">3D Visualization</option>
                <option value="ai">AI Integreation</option>
                <option value="web3">Web3 Development</option>
                <option value="apps">Immersive Apps</option>
                <option value="data">Data Visulization System</option>
                <option value=""></option>
              </select>
            </motion.div>

            <motion.div variants={itemVariants} className='mb-6'>
              <label variants={itemVariants} htmlFor="message" className='block text-gray-300 font-medium mb-2'>Your Message</label>
              <textarea name="message" id="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className='w-full bg-dark border border-gray-700 px-5 py-3
                rounded-lg focus:outline-none focus:ring-2 focus:ring-primary
                focus:border-transparent placeholder:text-sm'
                placeholder='Tell us about your project..'
                required
              >
              </textarea>
            </motion.div>

            <motion.button variants={itemVariants}
            type='submit'
            className='w-full bg-primary text-dark py-4 px-6 rounded-lg
            font-bold hover:bg-opacity-80 transition cursor-pointer mt-4'
            >
              Send Message
            </motion.button>



          </motion.form>


        </div>
      </div>
    </motion.div>
  )
}

export default Contact