import React from 'react'

const HeadingTage = ({firstText,seacandText}) => {
  return (
    <>
      <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
          {firstText} <span className='heading-text-transprent'>{seacandText}</span>
        </h2>
    
    </>
  )
}

export default HeadingTage