import { useLoaderData } from "react-router-dom";
import AppCard from "../UI/AppCard";

const Apps = () => {
  const apps = useLoaderData();

  return (
    <>

<div>
<h2 className='font-semibold text-2xl text-center mb-8'>
        All Apps
      </h2>
</div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {apps.map((app) => (
        <AppCard key={app.id} app={app} />
      ))}
    </div>

    </>
  );
};

export default Apps;