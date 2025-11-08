import React, { useEffect, useState } from 'react';
import API from '../api/api';
import SkillCard from '../components/SkillCard';

export default function Browse(){
  const [skills, setSkills] = useState([]);
  useEffect(()=>{ API.get('/skills').then(r=>setSkills(r.data)); },[]);
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Discover New Skills</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skills.map(s => <SkillCard key={s._id} skill={s} />)}
      </div>
    </div>
  )
}
