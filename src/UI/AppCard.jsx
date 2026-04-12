import React from 'react'

const AppCard = ({app}) => {
  return (
      <div
                key={app.id}
                className="bg-white rounded-2xl shadow-md p-6 text-center"
              >
                <img
                  src={app.image}
                  className="w-32 h-32 mx-auto mb-4"
                  alt={app.title}
                />

                <h2 className="text-lg font-semibold">
                  {app.title}
                </h2>

                <div className="flex justify-center gap-4 mt-3 text-sm">
                  <span className="text-green-600">
                    ⬇ {app.downloads}
                  </span>
                  <span className="text-orange-500">
                    ⭐ {app.rating}
                  </span>
                </div>
              </div>
  )
}

export default AppCard