import React, { useState, useContext } from 'react';
import API from '../api';
import {AuthContext} from '../context/AuthContext'; // fixed
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css'; 

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', { name, email, password }); // match backend
      console.log("Signup response:", res.data);


       const { user, token } = res.data; 
       login(user, token); // store user and token
    navigate('/dashboard');
  } catch (error) {
    console.error(error);
    setErr(error.response?.data?.msg || 'Signup failed');
  }
};


      

  return (
   <div className="auth-container">
      <h2>Sign Up</h2>
      {err && <div style={{ color: 'red' }}>{err}</div>}
      <form onSubmit={submit}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit">Create account</button>
      </form>
      <Link to="/login">Login</Link>
    </div>
  );
}
