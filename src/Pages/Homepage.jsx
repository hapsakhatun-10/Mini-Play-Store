import React from 'react'
import Banner from '../homepage/BAnner'
import { TrendingApps } from '../homepage/TrendingApps'
import StartApps from '../homepage/StartApps'
import { useLoaderData } from 'react-router'

const Homepage = () => {

const data=useLoaderData()
console.log(data,"data home")


  return (
    <>
    <Banner />
     <StartApps />
    <TrendingApps />
   
    </>
  )
}

export default Homepage