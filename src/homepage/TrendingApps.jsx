
import React from 'react';
import { use } from 'react';
import AppCard from '../UI/AppCard';

const appsPromise = fetch("/data.json").then((res) => res.json());

const TrendingApps = () => {
  const apps = use(appsPromise);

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
            apps.map((app) => (
            <AppCard app={app}/>
            ))
          }

        </div>
      </div>
    </>
  );
};

export default TrendingApps;
