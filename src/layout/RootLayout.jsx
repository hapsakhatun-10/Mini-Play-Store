import React from 'react'

import { Outlet } from 'react-router'
import Navber from '../Components/Navber'
import Footer from '../Components/Footer'
const RootLayout = () => {
  return (
    <div>
      <Navber/>

<Outlet />
{/* dynamic */}
<Footer />    
</div>
  )
}

export default RootLayout
