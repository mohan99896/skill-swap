import React, { useState } from 'react';
import API from '../api/api';

export function Register({ onSuccess }) {
  const [form, setForm] = useState({name:'',email:'',password:''});
  const submit = async e => {
    e.preventDefault();
    const res = await API.post('/auth/register', form);
    localStorage.setItem('token', res.data.token);
    onSuccess(res.data.user);
  }
  return (
    <form onSubmit={submit} className="max-w-md mx-auto">
      <input className="w-full p-3 mb-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
      <input className="w-full p-3 mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
      <input type="password" className="w-full p-3 mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
      <button className="px-4 py-2 bg-blue-600 text-white rounded">Register</button>
    </form>
  )
}

export function Login({ onSuccess }) {
  const [form, setForm] = useState({email:'',password:''});
  const submit = async e => {
    e.preventDefault();
    const res = await API.post('/auth/login', form);
    localStorage.setItem('token', res.data.token);
    onSuccess(res.data.user);
  }
  return (
    <form onSubmit={submit} className="max-w-md mx-auto">
      <input className="w-full p-3 mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
      <input type="password" className="w-full p-3 mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
      <button className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
    </form>
  )
}
