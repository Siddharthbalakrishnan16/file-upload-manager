import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const navigate = useNavigate();

  const handleRegister = () => {
    if (password !== confirm) {
      alert('Passwords do not match');
      return;
    }
    // Save user locally (demo)
    localStorage.setItem('user', JSON.stringify({ name, email }));
    navigate('/');
  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>
      <input type="text" placeholder="Full Name" onChange={e => setName(e.target.value)} />
      <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <input type="password" placeholder="Confirm Password" onChange={e => setConfirm(e.target.value)} />
      <button onClick={handleRegister}>Create Account</button>
    </div>
  );
}

export default Register;
