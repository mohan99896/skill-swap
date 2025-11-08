import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Browse from './pages/Browse';
import AddSkill from './pages/AddSkill';
import Profile from './pages/Profile';
import SkillView from './pages/SkillView';
import Chat from './pages/Chat';
import VideoCall from './pages/VideoCall';
import Nav from './components/Nav';
import API from './api/api';

export default function App(){
  const [user, setUser] = useState(null);

  useEffect(()=> {
    const token = localStorage.getItem('token');
    if (token) {
      API.get('/users/me').then(r => setUser(r.data)).catch(()=>localStorage.removeItem('token'));
    }
  },[]);

  return (
    <div>
      <Nav user={user} setUser={setUser}/>
      <main className="p-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/add" element={<AddSkill user={user} />} />
          <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
          <Route path="/skill/:id" element={<SkillView user={user} />} />
          <Route path="/chat/:id" element={<Chat user={user} />} />
          <Route path="/call/:id" element={<VideoCall user={user} />} />
        </Routes>
      </main>
    </div>
  )
}
