'use client'
import React from 'react'

const Button = ({ btnName,className, children, size = 'md', onClick }) => {

  const bg = {
    'btn-primary': 'bg-primary text-white',
    'bg-outline': 'border border-gray-200 bg-white text-black'
  }

  const sizes = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-2 text-lg'
  }

  return (
    <button 
      onClick={onClick}
      className={`${bg[btnName]} ${className}  ${sizes[size]} rounded`}
    >
      {children}
    </button>
  )
}

export default Button