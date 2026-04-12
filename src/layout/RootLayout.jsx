import React from 'react';
import { Outlet, useNavigation } from "react-router-dom";
import Navber from '../Components/Navber';
import Footer from '../Components/Footer';

const RootLayout = () => {
  const navigation = useNavigation(); // ✅ add this

  return (
    <div>
      <Navber />

      {
        navigation.state === "loading" ? (
          <div className="flex justify-center items-center h-screen">
            <span className="loading loading-spinner loading-lg text-purple-600"></span>
          </div>
        ) : (
          <Outlet />
        )
      }

      <Footer />
    </div>
  );
};

export default RootLayout;
