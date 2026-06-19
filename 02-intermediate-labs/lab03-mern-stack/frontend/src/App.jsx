import React, { useEffect, useState } from 'react';
import { UserPlus, Users, Mail, Loader2, Trash2 } from 'lucide-react';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/users`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    try {
      const res = await fetch(`${API_URL}/api/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Failed to add user');
      setFormData({ name: '', email: '' });
      fetchUsers();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 py-4 px-8 mb-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xl">
            <Users size={28} />
            <span>MERN Lab</span>
          </div>
          <div className="text-slate-400 text-sm font-medium">
            Docker Orchestration Demo
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Form Section */}
        <section className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-8">
            <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <UserPlus size={20} className="text-blue-500" />
              Add New User
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
              >
                Create User
              </button>
            </form>
          </div>
        </section>

        {/* List Section */}
        <section className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                Registered Users
                <span className="bg-blue-100 text-blue-600 px-2.5 py-0.5 rounded-full text-xs">
                  {users.length}
                </span>
              </h2>
              <button 
                onClick={fetchUsers}
                className="text-slate-400 hover:text-blue-500 transition-colors p-1"
              >
                <Loader2 size={18} className={loading ? 'animate-spin' : ''} />
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {loading && users.length === 0 ? (
                <div className="p-12 text-center text-slate-400">
                  <Loader2 className="mx-auto mb-4 animate-spin text-blue-500" size={32} />
                  <p>Connecting to backend...</p>
                </div>
              ) : users.length === 0 ? (
                <div className="p-12 text-center text-slate-400">
                  <p>No users found in MongoDB.</p>
                </div>
              ) : (
                users.map(user => (
                  <div key={user._id} className="p-5 flex items-center justify-between group hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold border border-blue-100">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800">{user.name}</h3>
                        <p className="text-sm text-slate-500 flex items-center gap-1">
                          <Mail size={14} />
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-100 text-amber-700 text-sm flex gap-3">
            <div className="font-bold">Note:</div>
            <p>This data is stored in a <strong>Named Volume</strong> inside MongoDB. Even if you stop the container, this list will persist!</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
