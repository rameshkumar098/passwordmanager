// PassForm.jsx
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_URL = "http://localhost:3000/passwords/"; // Backend URL

const PassForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ site: "", username: "", password: "", id: null });
  const [passwordArray, setPasswordArray] = useState([]);

  // Fetch all passwords from backend
  const getPasswords = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch passwords");
      const data = await res.json();
      // Convert _id to id for frontend
      const formatted = data.map((item) => ({ ...item, id: item._id }));
      setPasswordArray(formatted);
    } catch (err) {
      console.error(err);
      toast.error("⚠️ Could not fetch passwords from backend.");
    }
  };

  useEffect(() => {
    getPasswords();
  }, []);

  // Save or update password
  const savePassword = async () => {
    if (!form.site.trim() || !form.username.trim() || !form.password.trim()) {
      toast.warning("⚠️ Fill all fields");
      return;
    }

    try {
      if (form.id) {
        // Update existing password
        const res = await fetch(`${API_URL}${form.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ site: form.site, username: form.username, password: form.password }),
        });
        if (!res.ok) throw new Error("Failed to update password");
        const updated = await res.json();
        setPasswordArray(passwordArray.map((p) => (p.id === form.id ? { ...updated, id: form.id } : p)));
        toast.success("✅ Password updated successfully!");
      } else {
        // Add new password
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ site: form.site, username: form.username, password: form.password }),
        });
        if (!res.ok) throw new Error("Failed to add password");
        const newPass = await res.json();
        setPasswordArray([...passwordArray, { ...newPass, id: newPass.insertedId }]);
        toast.success("✅ Password added successfully!");
      }

      // Reset form
      setForm({ site: "", username: "", password: "", id: null });
    } catch (err) {
      console.error(err);
      toast.error("⚠️ Could not save password. Check backend.");
    }
  };

  // Edit password
  const handleEdit = (item) => {
    setForm({ site: item.site, username: item.username, password: item.password, id: item.id });
  };

  // Delete password
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete password");
      setPasswordArray(passwordArray.filter((p) => p.id !== id));
      toast.success("🗑️ Password deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("⚠️ Could not delete password.");
    }
  };

  // Input change handler
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <>
      <div className="min-h-screen flex items-center justify-center px-4" style={{ marginTop: "100px" }}>
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl p-10 w-full max-w-3xl text-center text-white flex flex-col gap-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-white tracking-wide">MAAN OX</h1>
            <p className="text-slate-200 mt-2">Welcome to the MAAN OX management system.</p>
          </div>

          {/* Form */}
          <div className="flex flex-col gap-4">
            <input
              type="text"
              value={form.site}
              name="site"
              onChange={handleChange}
              placeholder="Enter Website URL"
              className="p-3 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder-slate-200 w-full"
            />
            <div className="flex flex-wrap gap-3">
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter User Name"
                className="flex-1 min-w-[45%] p-3 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder-slate-200 w-full"
              />
              <div className="relative flex-1 min-w-[45%]">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full p-3 pr-10 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder-slate-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-slate-200 hover:text-blue-400 cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            <button
              onClick={savePassword}
              className="mt-4 bg-indigo-500 hover:bg-indigo-600 transition-all duration-300 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              {form.id ? "Update Password" : "Add Password"}
            </button>
          </div>

          {/* Password Table */}
          <div className="w-full overflow-x-auto">
            <h2 className="text-2xl font-bold py-4 text-center">Your Passwords</h2>
            {passwordArray.length === 0 ? (
              <p className="text-white">No passwords saved yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="table-auto w-full min-w-[600px] rounded-xl overflow-hidden border border-white/30 backdrop-blur-sm text-white shadow-md">
                  <thead className="bg-white/20 border-b border-white/30">
                    <tr>
                      <th className="py-3 px-4 text-center uppercase tracking-wide">Site</th>
                      <th className="py-3 px-4 text-center uppercase tracking-wide">User Name</th>
                      <th className="py-3 px-4 text-center uppercase tracking-wide">Password</th>
                      <th className="py-3 px-4 text-center uppercase tracking-wide">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/20">
                    {passwordArray.map((item) => (
                      <tr key={item.id} className="hover:bg-white/10 transition-colors">
                        <td className="py-2 px-4 text-center">
                          <a href={item.site} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-600 underline">
                            {item.site}
                          </a>
                        </td>
                        <td className="py-2 px-4 text-center">{item.username}</td>
                        <td className="py-2 px-4 text-center">{item.password}</td>
                        <td className="py-2 px-4 text-center space-x-2">
                          <button onClick={() => handleEdit(item)} className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md transition cursor-pointer">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(item.id)} className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded-md transition cursor-pointer">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="dark" />
    </>
  );
};

export default PassForm;
