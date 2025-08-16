import React from "react"
import { Link } from "react-router-dom";
import "tailwindcss";
export default function Navigation() {  
  return (
    <aside className="w-64 bg-stone-100 shadow-md">
      <div className="p-4 font-semibold text-lg border-b text-center">
        <Link to='/' className="text-center">IAM System</Link>
      </div>
      <nav className="mt-4">
        <ul>
          <li>
            <Link to='/' className="flex items-center px-4 py-2 text-blue-600 bg-white rounded-md mx-2">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <image href="../../public/icons8-dashboard-100.png" x="0" y="0" height="24" width="24" />
              </svg>
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/users" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md mx-2">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <image href="../../public/icons8-user-100.png" x="0" y="0" height="24" width="24" />
              </svg>
              Users
            </Link>
          </li>
          <li>
            <Link to="/groups" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md mx-2">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <image href="../../public/icons8-users-100.png" x="0" y="0" height="24" width="24" />
              </svg>
              Groups
            </Link>
          </li>
          <li>
            <Link to="/roles" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md mx-2">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <image href="../../public/icons8-tag-100.png" x="0" y="0" height="24" width="24" />
              </svg>
              Roles
            </Link>
          </li>
          <li>
            <Link to="/modules" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md mx-2">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <image href="../../public/icons8-table-100.png" x="0" y="0" height="24" width="24" />
              </svg>
              Modules
            </Link>
          </li>
          <li>
            {localStorage.getItem("token") && (
              <Link
                to="/logout"
                className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md mx-2"
              >
                <svg
                  className="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <image
                    href="../../public/icons8-logout-100.png"
                    x="0"
                    y="0"
                    height="24"
                    width="24"
                  />
                </svg>
                Logout
              </Link>
            )}
          </li>
        </ul>
      </nav>
    </aside>
    
  );
  
}
