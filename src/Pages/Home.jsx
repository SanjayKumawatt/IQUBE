import React from 'react'
import Hero from '../Components/Hero'
import PlatformPillars from '../Components/PlatformOverview'
import IndustryGap from '../Components/Industrygap'
import DesignedFor from '../Components/DesignedFor'
import ProcessAndCTA from '../Components/ProcessAndCTA'

const Home = () => {
  return (
    <div>
        <Hero/>
        <DesignedFor/>
        <PlatformPillars/>
        <IndustryGap/>
        <ProcessAndCTA/>
        
        
    </div>
  )
}

export default Home