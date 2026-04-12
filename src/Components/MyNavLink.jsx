import React, { Children } from 'react'
import { NavLink } from 'react-router'

const MyNavLink = ({to,children}) => {
const activeStyle = "text-purple-800 border border-purple-800 px-3 py-1 rounded";
const normalStyle = "px-3 py-1";


  return (

    <NavLink to={to}
  
      className={({ isActive }) =>
        isActive ? activeStyle : normalStyle
      }>
        {children}

      </NavLink>
  )
}

export default MyNavLink