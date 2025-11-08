import React, { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import API from '../api/api';
import { useParams } from 'react-router-dom';

let socket;

export default function Chat({ user }){
  const { id } = useParams();
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const divRef = useRef();

  useEffect(() => {
    (async ()=> {
      const r = await API.get(`/messages/conversation/${id}`);
      setMsgs(r.data);
    })();
    socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000');
    socket.on('connect', ()=> {
      if (user) socket.emit('user:online', user._id);
    });
    socket.on('chat:new', (m) => {
      setMsgs(prev => [...prev, m]);
      divRef.current?.scrollIntoView({behavior:'smooth'});
    });
    return ()=> socket.disconnect();
  }, []);

  const send = async () => {
    if (!text) return;
    socket.emit('chat:send', { from: user._id, to: id, content: text });
    setText('');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h3 className="text-xl font-bold">Chat</h3>
      <div className="border rounded p-4 h-96 overflow-auto">
        {msgs.map(m => (
          <div key={m._id} className={`mb-2 ${m.from===user._id ? 'text-right' : ''}`}>
            <div className="inline-block p-2 rounded bg-gray-100">{m.content}</div>
          </div>
        ))}
        <div ref={divRef}></div>
      </div>
      <div className="mt-4 flex gap-2">
        <input value={text} onChange={e=>setText(e.target.value)} className="flex-1 p-2 border rounded"/>
        <button onClick={send} className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
      </div>
    </div>
  )
}
