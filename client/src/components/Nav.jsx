import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Nav({ user, setUser }){
  const nav = useNavigate();
  function logout(){
    localStorage.removeItem('token');
    setUser(null);
    nav('/');
  }
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
      <div className="flex items-center gap-4">
        <div className="font-bold text-2xl">SS</div>
        <div className="hidden md:flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/browse">Browse Skills</Link>
          <Link to="/add">Add Skill</Link>
        </div>
      </div>
      <div>
        {user ? (
          <div className="flex items-center gap-4">
            <Link to="/profile">{user.name}</Link>
            <button onClick={logout} className="px-4 py-2 bg-gradient-to-r from-purple-400 to-blue-400 text-white rounded">Logout</button>
          </div>
        ) : (
          <div className="flex gap-4">
            <Link to="/login" className="text-sm px-3 py-2 border rounded">Login</Link>
            <Link to="/register" className="text-sm px-3 py-2 bg-blue-500 text-white rounded">Register</Link>
          </div>
        )}
      </div>
    </nav>
  )
}
