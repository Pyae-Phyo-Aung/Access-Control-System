import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api.js";

export default function Role() {
  const [roles, setRoles] = useState([]);
  const [modules, setModules] = useState([]);
  const [name, setName] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState({}); 

  const fetchRoles = () => {
    api.get("/roles")
      .then((res) => setRoles(res.data))
      .catch((err) => console.error("Error fetching roles:", err));
    
    api.get("/modules")
      .then((res) => setModules(res.data))
      .catch((err) => console.error("Error fetching modules:", err));
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handlePermissionToggle = (moduleId, perm) => {
    setSelectedPermissions((prev) => {
      const current = prev[moduleId] || [];
      const updated = current.includes(perm)
        ? current.filter((p) => p !== perm)
        : [...current, perm];
      return { ...prev, [moduleId]: updated };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    api.post("/roles", {
      name,
      permissions: selectedPermissions,
    })
      .then((res) => {
        setRoles([...roles, res.data]);
        setName("");
        setSelectedPermissions({});
      })
      .catch((err) => console.error("Error adding role:", err));
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this role?")) return;
    try {
      const res = await fetch(`http://localhost:3000/roles/${id}`, { method: "DELETE" });
      if (res.ok) {
        alert("Role deleted successfully!");
        setRoles(roles.filter((g) => g.id !== id));
      } else {
        const err = await res.json();
        alert("Error: " + err.error);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="flex flex-col items-center mt-10 space-y-4">
      <form
        className="flex flex-col space-y-4 w-[800px] bg-white p-4 rounded shadow-md border border-gray-200"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Enter role name"
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <div>
          <h3 className="font-semibold mb-2">Assign Permissions</h3>
          {modules.map((mod) => (
            <div key={mod.id} className="flex items-center space-x-2 mb-1">
              <span className="w-32">{mod.name}</span>
              {["create", "read", "update", "delete"].map((perm) => (
                <label key={perm} className="flex items-center space-x-1 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedPermissions[mod.id]?.includes(perm) || false}
                    onChange={() => handlePermissionToggle(mod.id, perm)}
                  />
                  <span>{perm}</span>
                </label>
              ))}
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="bg-green-500 text-white text-sm px-4 py-2 rounded hover:bg-green-600"
        >
          Add Role
        </button>
      </form>

      <table className="min-w-[800px] bg-white border border-gray-200 shadow-md">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">ID</th>
            <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">Name</th>
            <th className="py-2 px-4 border-b text-left text-gray-600 text-sm">Action</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => (
            <tr key={role.id} className="hover:bg-gray-50">
              <td className="py-2 px-4 border-b text-sm">{role.id}</td>
              <td className="py-2 px-4 border-b text-sm">{role.name}</td>
              <td className="py-2 px-4 border-b space-x-1">
                <Link
                  to={`/roleupdate/${role.id}`}
                  className="bg-blue-500 text-white text-xs px-2 py-1 rounded hover:bg-blue-600"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(role.id)}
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
