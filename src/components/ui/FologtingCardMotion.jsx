'use client'
import React from 'react'
import { motion } from "framer-motion";

const FologtingCardMotion = ({children,className}) => {
  return (
    <motion.div 
      animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    className={className}
    >{children}</motion.div>
  )
}

export default FologtingCardMotion