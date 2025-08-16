import React from "react"
export default function Dashboard(){
  return (
    <div>
      <h1 className="text-6xl font-bold mb-8 text-center m-25">Welcome to the Access Control Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <img src="../../public/icons8-user-100.png" alt="" className="w-8 h-8 mx-auto text-gray-700 mb-2"  />
          <p className="font-medium">Users</p>
          <p className="text-2xl font-bold">10</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <img src="../../public/icons8-users-100.png" alt="" className="w-8 h-8 mx-auto text-gray-700 mb-2"  />
          <p className="font-medium">Groups</p>
          <p className="text-2xl font-bold">3</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <img src="../../public/icons8-tag-100.png" alt="" className="w-8 h-8 mx-auto text-gray-700 mb-2"  />
          <p className="font-medium">Roles</p>
          <p className="text-2xl font-bold">5</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <img src="../../public/icons8-table-100.png" alt="" className="w-8 h-8 mx-auto text-gray-700 mb-2"  />
          <p className="font-medium">Modules</p>
          <p className="text-2xl font-bold">8</p>
        </div>
      </div>
    </div>
  );
}