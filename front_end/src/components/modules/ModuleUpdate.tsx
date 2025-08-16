import React from "react"
import { Link } from "react-router-dom";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
export default function ModuleUpdate() {
  const { id } = useParams();
const navigate = useNavigate();
  const [name, setName] = useState("");  
  const [loading, setLoading] = useState(true);

      useEffect(() => {
    fetch(`http://localhost:3000/modules/${id}`)
      .then(res => res.json())
      .then(data => {
        setName(data.name || "");
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`http://localhost:3000/modules/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    if (res.ok) {
      alert("Module updated successfully!");
      navigate("/modules");
    } else {
      const err = await res.json();
      alert("Error: " + err.error);
    }
  };

  if (loading) return <p>Loading...</p>;
  return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
          <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800">Update Module</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">Name</label>
                  <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-2 text-gray-700 bg-gray-100 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={ name || "" }
              onChange={e => setName(e.target.value)}
                  />
              </div>
              <button 
                  type="submit" 
                  className="w-full px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
              >
                  Update
              </button>
              </form>
          </div>
        </div>
  );
}