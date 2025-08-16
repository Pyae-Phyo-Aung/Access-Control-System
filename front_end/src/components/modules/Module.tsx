import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api.js";

export default function Module() {
  const [modules, setModules] = useState([]);
  const [roles, setRoles] = useState([]);
  const [name, setName] = useState("");
  const [selectedRoles, setSelectedRoles] = useState<number[]>([]);

  const fetchModules = () => {
    api.get("/modules")
      .then((res) => setModules(res.data))
      .catch((err) => console.error("Error fetching modules:", err));
  };
  const fetchRoles = () => {
    api.get("/roles")
      .then((res) => setRoles(res.data))
      .catch((err) => console.error("Error fetching roles:", err));
  };

  useEffect(() => {
    fetchModules();
    fetchRoles();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    api.post("/modules", { name, roles: selectedRoles })
      .then((res) => {
        fetchModules(); 
        setName("");
        setSelectedRoles([]);
      })
      .catch((err) => console.error("Error adding module:", err));
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this module?")) return;
    try {
      const res = await fetch(`http://localhost:3000/modules/${id}`, { method: "DELETE" });
      if (res.ok) {
        setModules(modules.filter((m) => m.id !== id));
      } else {
        const err = await res.json();
        alert("Error: " + err.error);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  const toggleRole = (roleId: number) => {
    setSelectedRoles((prev) =>
      prev.includes(roleId) ? prev.filter((id) => id !== roleId) : [...prev, roleId]
    );
  };

  return (
    <div className="flex flex-col items-center mt-10 space-y-4">
      <form
        className="flex flex-col space-y-4 w-[800px] bg-white p-4 rounded shadow-md border border-gray-200"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Enter module name"
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <div className="flex flex-wrap gap-2">
          {roles.map((role) => (
            <label key={role.id} className="flex items-center space-x-1 text-sm">
              <input
                type="checkbox"
                checked={selectedRoles.includes(role.id)}
                onChange={() => toggleRole(role.id)}
                className="rounded border-gray-300"
              />
              <span>{role.name}</span>
            </label>
          ))}
        </div>

        <button
          type="submit"
          className="bg-green-500 text-white text-sm px-4 py-2 rounded hover:bg-green-600"
        >
          Add Module
        </button>
      </form>

      <table className="min-w-[800px] bg-white border border-gray-200 shadow-md">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">ID</th>
            <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">Name</th>
            <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">Roles</th>
            <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">Action</th>
          </tr>
        </thead>
        <tbody>
          {modules.map((module) => (
            <tr key={module.id} className="hover:bg-gray-50">
              <td className="py-2 px-4 border-b text-sm">{module.id}</td>
              <td className="py-2 px-4 border-b text-sm">{module.name}</td>
              <td className="py-2 px-4 border-b text-sm">
                {module.roles?.length
                  ? module.roles.map((r: any) => r.name).join(", ")
                  : "—"}
              </td>
              <td className="py-2 px-4 border-b space-x-1">
                <Link
                  to={`/moduleupdate/${module.id}`}
                  className="bg-blue-500 text-white text-xs px-2 py-1 rounded hover:bg-blue-600"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(module.id)}
                  className="bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
