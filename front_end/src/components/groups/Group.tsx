import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api.js";

export default function Group() {
  const [groups, setGroups] = useState<any[]>([]);
  const [roles, setRoles] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [selectedRoles, setSelectedRoles] = useState<number[]>([]);

  const fetchGroups = async () => {
    try {
      const res = await api.get("/groups");
      setGroups(res.data);
    } catch (err) {
      console.error("Error fetching groups:", err);
    }
  };

  const fetchRoles = async () => {
    try {
      const res = await api.get("/roles");
      setRoles(res.data);
    } catch (err) {
      console.error("Error fetching roles:", err);
    }
  };

  useEffect(() => {
    fetchGroups();
    fetchRoles();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      console.log("Creating group:", { name, roles: selectedRoles });
      const res = await api.post("/groups", { name, roles: selectedRoles });
      setGroups([...groups, res.data]);
      setName("");
      setSelectedRoles([]);
    } catch (err) {
      console.error("Error creating group:", err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this group?")) return;
    try {
      const res = await fetch(`http://localhost:3000/groups/${id}`, { method: "DELETE" });
      if (res.ok) {
        setGroups(groups.filter((g) => g.id !== id));
        alert("Group deleted successfully!");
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
        className="flex flex-col space-y-2 w-[800px] bg-white p-4 rounded shadow-md border border-gray-200"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Enter group name"
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label className="text-sm font-medium">Assign Roles:</label>
        <select
          multiple
          value={selectedRoles.map(String)}
          onChange={(e) => {
            const selected = Array.from(e.target.selectedOptions).map((opt) => parseInt(opt.value));
            setSelectedRoles(selected);
          }}
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 h-32"
        >
          {roles.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-green-500 text-white text-sm px-4 py-2 rounded hover:bg-green-600"
        >
          Add Group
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
          {groups.map((group) => (
            <tr key={group.id} className="hover:bg-gray-50">
              <td className="py-2 px-4 border-b text-sm">{group.id}</td>
              <td className="py-2 px-4 border-b text-sm">{group.name}</td>
              <td className="py-2 px-4 border-b text-sm">
                {Array.isArray(group.roles) ? group.roles.join(", ") : ""}
              </td>
              <td className="py-2 px-4 border-b space-x-1">
                <Link
                  to={`/groupupdate/${group.id}`}
                  className="bg-blue-500 text-white text-xs px-2 py-1 rounded hover:bg-blue-600"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(group.id)}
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
