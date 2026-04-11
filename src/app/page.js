import React from 'react'
import HeroSection from '../components/HomePageDesign/HeroSection'
import ServicesPreview from '../components/HomePageDesign/ServicesPreview'
import MissionSection from '../components/HomePageDesign/MissionSection'
import TestimonialsSection from '../components/HomePageDesign/TestimonialsSection'




const page = () => {
  return (
    <div >
   
      <div className='md:px-20'>
           <HeroSection></HeroSection>
      <ServicesPreview></ServicesPreview>
      </div>
      <MissionSection></MissionSection>
      <TestimonialsSection></TestimonialsSection>
    </div>
  )
}

export default page