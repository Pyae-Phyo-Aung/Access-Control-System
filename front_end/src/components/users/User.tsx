import React from "react"
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api.js";

export default function User() {
    const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/users")
      .then((response) => {
          setUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

    
    return (
        <div className="flex flex-col items-center mt-10 space-y-4">
            <div className="flex justify-between items-center w-[800px]">
                <h2 className="text-lg font-semibold text-gray-700">User List</h2>
            </div>
            <table className="min-w-[800px] bg-white border border-gray-200 shadow-md">
                <thead>
                <tr className="bg-gray-100">
                    <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">ID</th>
                        <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">Full Name</th>
                        <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">Email</th>
                        <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">Group</th>
                    <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">Action</th>
                </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                       <tr key={user.id} className="hover:bg-gray-50" >
                        <td className="py-2 px-4 border-b text-sm">{user.id}</td>
                        <td className="py-2 px-4 border-b text-sm">{user.name}</td>
                        <td className="py-2 px-4 border-b text-sm">{user.email}</td>
                        <td className="py-2 px-4 border-b text-sm">
                            {user.groups && user.groups.length > 0
                            ? user.groups.map((g) => g.name).join(", ")
                            : "—"}
                        </td>
                        <td className="py-2 px-4 border-b space-x-1">
                            <Link to='/userupdate' className="bg-blue-500 text-white text-xs px-2 py-1 rounded hover:bg-blue-600">Edit</Link>
                            <Link to='/userdelete' className="bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600">Delete</Link>
                        </td>
                    </tr>
                    ))}
                    
                </tbody>
            </table>
        </div>
    );
}