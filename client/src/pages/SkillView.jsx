import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../api/api';

export default function SkillView({ user }){
  const { id } = useParams();
  const [skill, setSkill] = useState(null);
  const nav = useNavigate();

  useEffect(()=> { API.get(`/skills/${id}`).then(r=>setSkill(r.data)); },[id]);

  const access = async () => {
    if (!user) return nav('/login');
    await API.post(`/skills/${id}/access`);
    const r = await API.get(`/skills/${id}`);
    setSkill(r.data);
  }

  if (!skill) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex gap-6">
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{skill.title}</h1>
          <p className="mt-4">{skill.description}</p>
          <div className="mt-6">
            <button onClick={access} className="px-4 py-2 gradient text-white rounded">Access for {skill.priceCredits} credits</button>
            <Link to={`/chat/${skill.owner._id}`} className="ml-4 text-sm underline">Message</Link>
            <Link to={`/call/${skill.owner._id}`} className="ml-4 text-sm underline">Video Call</Link>
          </div>
        </div>
        <div className="w-1/3">
          <div className="bg-white p-4 rounded shadow">
            <div>Owner</div>
            <div className="font-semibold">{skill.owner?.name}</div>
            <div className="mt-4">Lectures: {skill.lectures?.length || 0}</div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        {skill.lectures?.map(l => (
          <div key={l._id} className="p-4 bg-white rounded shadow">
            <h4 className="font-bold">{l.title}</h4>
            <p className="text-sm">{l.type} - {l.durationMinutes || '—'} min</p>
            {l.type === 'video' && <video className="w-full mt-2" controls src={l.content} />}
            {l.type === 'text' && <p className="mt-2">{l.content}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
