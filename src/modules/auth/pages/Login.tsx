
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../context/AuthContext.tsx';

interface TestCredential {
  email: string;
  password: string;
  name: string;
  role: 'ADMIN' | 'RECEPTIONIST' | 'DOCTOR' | 'PATIENT';
}

// Test credentials
const TEST_CREDENTIALS: TestCredential[] = [
  { email: 'doctor@test.com', password: 'password123', name: 'Dr. John', role: 'DOCTOR' },
  { email: 'admin@test.com', password: 'password123', name: 'Admin User', role: 'ADMIN' },
  { email: 'receptionist@test.com', password: 'password123', name: 'Receptionist', role: 'RECEPTIONIST' },
  { email: 'patient@test.com', password: 'password123', name: 'Patient', role: 'PATIENT' },
];

const Login: React.FC = () => {
  const [email, setEmail] = useState('doctor@test.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const authContext = useContext(AuthContext);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Find matching credentials
    const user = TEST_CREDENTIALS.find(
      (cred) => cred.email === email && cred.password === password
    );

    if (user && authContext) {
      const token = `fake_token_${user.role}`;
      authContext.login(
        {
          id: `user_${user.role}`,
          role: user.role,
          hospitalId: 'hospital_001',
        },
        token
      );

      // Route based on role
      const routes: Record<string, string> = {
        DOCTOR: '/doctor',
        ADMIN: '/admin',
        RECEPTIONIST: '/reception',
        PATIENT: '/patient',
      };
      navigate(routes[user.role]);
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>MediQueue Login</h2>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: '15px' }}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Login
        </button>
      </form>

      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
        <h4>Test Credentials:</h4>
        <ul style={{ fontSize: '12px' }}>
          {TEST_CREDENTIALS.map((cred) => (
            <li key={cred.email}>
              <strong>{cred.role}</strong>: {cred.email} / {cred.password}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Login;
