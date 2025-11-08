import React, { useState } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function AddSkill({ user }){
  const nav = useNavigate();
  const [form, setForm] = useState({title:'',description:'',category:'',priceCredits:1, published:false});
  const [lectures, setLectures] = useState([]);

  if (!user) return <div>Please login to add skills.</div>

  const addLecture = () => {
    setLectures([...lectures, { title:'', type:'video', content:'', durationMinutes:5 }]);
  }

  const changeLecture = (i, key, val) => {
    const a = [...lectures]; a[i][key] = val; setLectures(a);
  }

  const submit = async () => {
    const payload = {...form, lectures};
    const r = await API.post('/skills', payload);
    nav(`/skill/${r.data._id}`);
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-3xl font-bold">Add a New Skill</h2>
      <input className="w-full p-3 mt-4" placeholder="Skill Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
      <textarea className="w-full p-3 mt-4" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
      <input className="w-full p-3 mt-4" placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/>
      <div className="mt-4">
        <h3 className="font-bold">Lectures</h3>
        {lectures.map((l,i)=>(
          <div key={i} className="p-3 border rounded mt-2">
            <input className="w-full p-2 mb-2" placeholder="Lecture Title" value={l.title} onChange={e=>changeLecture(i,'title',e.target.value)}/>
            <select value={l.type} onChange={e=>changeLecture(i,'type',e.target.value)} className="p-2 mb-2">
              <option value="video">Video</option>
              <option value="text">Text</option>
            </select>
            <input className="w-full p-2 mb-2" placeholder="Content (video URL or text)" value={l.content} onChange={e=>changeLecture(i,'content',e.target.value)}/>
            <input className="w-full p-2" placeholder="Duration minutes" value={l.durationMinutes} onChange={e=>changeLecture(i,'durationMinutes',e.target.value)}/>
          </div>
        ))}
        <button onClick={addLecture} className="mt-3 px-3 py-2 bg-gray-100 rounded">+ Add Lecture</button>
      </div>

      <div className="mt-6">
        <button onClick={submit} className="px-4 py-2 bg-gradient-to-r from-purple-400 to-blue-500 text-white rounded">Save Skill</button>
      </div>
    </div>
  )
}
