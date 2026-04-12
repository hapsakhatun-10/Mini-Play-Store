import React from 'react'
import Banner from '../homepage/BAnner'
import StartApps from '../homepage/StartApps'
import { useLoaderData } from 'react-router'
import TrendingApps from "../homepage/TrendingApps"
const Homepage = () => {

const data=useLoaderData()


  return (
    <>
    <Banner />
     <StartApps />
    <TrendingApps  />
   
    </>
  )
}

export default Homepage