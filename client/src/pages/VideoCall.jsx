import React, { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { useParams } from 'react-router-dom';

let socket;
let pc;

export default function VideoCall({ user }){
  const { id } = useParams();
  const localRef = useRef();
  const remoteRef = useRef();
  const [inCall, setInCall] = useState(false);

  useEffect(()=> {
    socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000');
    socket.on('connect', ()=> { if (user) socket.emit('user:online', user._id); });
    socket.on('webrtc:offer', async ({offer, from}) => {
      await createPeer();
      await pc.setRemoteDescription(offer);
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      socket.emit('webrtc:answer', { to: from, answer, from: user._id });
    });
    socket.on('webrtc:answer', async ({answer}) => {
      await pc.setRemoteDescription(answer);
    });
    socket.on('webrtc:ice', async ({candidate}) => {
      try { await pc.addIceCandidate(candidate); } catch(e){}
    });

    return ()=> socket.disconnect();
  }, []);

  async function createPeer() {
    pc = new RTCPeerConnection();
    pc.onicecandidate = e => {
      if (e.candidate) socket.emit('webrtc:ice', { to: id, candidate: e.candidate });
    };
    pc.ontrack = e => {
      remoteRef.current.srcObject = e.streams[0];
    };
    const localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    localRef.current.srcObject = localStream;
    localStream.getTracks().forEach(t => pc.addTrack(t, localStream));
  }

  async function startCall() {
    await createPeer();
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    socket.emit('webrtc:offer', { to: id, offer, from: user._id });
    setInCall(true);
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold">Video Call</h2>
      <div className="flex gap-4 mt-4">
        <video ref={localRef} autoPlay muted className="w-1/2 bg-black" />
        <video ref={remoteRef} autoPlay className="w-1/2 bg-black" />
      </div>
      <div className="mt-4">
        <button onClick={startCall} className="px-4 py-2 bg-green-500 text-white rounded">Call</button>
      </div>
    </div>
  )
}
