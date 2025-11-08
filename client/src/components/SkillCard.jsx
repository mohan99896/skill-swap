import React from 'react';
import { Link } from 'react-router-dom';

export default function SkillCard({ skill }){
  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gray-200" />
        <div>
          <div className="font-semibold">{skill.owner?.name || 'Unknown'}</div>
          <div className="text-sm text-gray-500">{skill.category}</div>
        </div>
      </div>
      <h3 className="text-xl font-bold mt-4">{skill.title}</h3>
      <p className="mt-2 text-gray-600">{skill.description}</p>
      <div className="mt-4 flex justify-between items-center">
        <Link to={`/skill/${skill._id}`} className="px-4 py-2 bg-gradient-to-r from-purple-400 to-blue-400 text-white rounded">View Skill</Link>
        <div className="text-sm text-gray-700">{skill.priceCredits} credits</div>
      </div>
    </div>
  )
}
