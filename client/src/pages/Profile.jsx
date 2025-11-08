import React, { useState } from 'react';
import API from '../api/api';

export default function Profile({ user, setUser }){
  const [form, setForm] = useState({ name: user?.name || '', bio: user?.bio || '', avatar: user?.avatar || '' });
  const save = async () => {
    const r = await API.put('/users/me', form);
    setUser(r.data);
    alert('Saved');
  };
  return (
    <div className="max-w-4xl mx-auto flex gap-8">
      <div>
        <div className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-200 to-blue-200 flex items-center justify-center">
          {form.avatar ? <img src={form.avatar} className="rounded-full w-full h-full object-cover" /> : 'Upload'}
        </div>
      </div>
      <div className="flex-1">
        <h2 className="text-3xl font-bold">Make Your Profile</h2>
        <input className="w-full p-3 mt-4" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <textarea className="w-full p-3 mt-4" value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})} />
        <input placeholder="Avatar URL (or base64)" className="w-full p-3 mt-4" value={form.avatar} onChange={e=>setForm({...form,avatar:e.target.value})}/>
        <div className="mt-4">
          <button onClick={save} className="px-4 py-2 rounded bg-gradient-to-r from-purple-400 to-blue-400 text-white">Save Profile</button>
        </div>
      </div>
    </div>
  )
}
