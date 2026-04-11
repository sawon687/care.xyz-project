'use client'
import React from 'react'
import { motion } from "framer-motion";

const ImgRightMotion = ({children,className}) => {
  return (
    <motion.div
       initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
   className={className} >{children}</motion.div>
  )
}

export default ImgRightMotion