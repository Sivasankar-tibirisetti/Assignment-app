import React, { useState, useContext } from 'react';
import API from '../api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import {jwtDecode} from 'jwt-decode';
import './Auth.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

 const submit = async (e) => {
  e.preventDefault();
  setErr(''); // clear previous error

  try {
    // Send login request
    const res = await API.post('/auth/login', { email, password });
    console.log("Login response:", res.data);

    let user, token;

    // Check if backend returned user and token
    if (res.data.user && res.data.token) {
      user = res.data.user;
      token = res.data.token;
    } else if (res.data.token) {
      // fallback: decode token if user is not provided
      token = res.data.token;
      const decoded = jwtDecode(token);  // decode JWT
      user = decoded.user || { email: decoded.email };
    } else {
      throw new Error("Invalid login response from server");
    }

    // Save user and token in context & localStorage
    login(user, token);

    // Navigate to dashboard
    navigate('/dashboard');
  } catch (error) {
    console.error("Login error:", error.response?.data || error.message);
    setErr(error.response?.data?.msg || error.message || 'Login failed');
  }
};


  return (
    <div className="auth-container">
      <h2>Login</h2>
      {err && <div className="error">{err}</div>}
      <form onSubmit={submit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          autoComplete="username"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />
        <button type="submit">Login</button>
      </form>
      <p>
        Don't have an account? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}
