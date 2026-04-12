
import React from 'react';
import { useLoaderData, Link } from "react-router-dom";
import AppCard from '../UI/AppCard';




const TrendingApps = () => {
  const apps = useLoaderData();

  return (
    <>
      <h2 className='font-bold text-4xl mb-8'>
        Trending Apps
      </h2>

      <h1>Trending app: {apps.length}</h1>

      <div className="py-10 px-4">
        <p className="text-center text-gray-500 mb-10">
          Discover the most popular apps right now
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {
            apps.slice(0, 9).map((app) => (
              <AppCard key={app.id} app={app} />
            ))
          }

        </div>
      </div>

      <div className="text-center mt-4">
        <Link to="/apps">
          <button className="btn bg-blue-800 text-white">
            View All
          </button>
        </Link>
      </div>
    </>
  );
};

export default TrendingApps;