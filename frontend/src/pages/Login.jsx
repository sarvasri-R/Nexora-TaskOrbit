
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const validUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (validUser) {
      localStorage.setItem('loggedInUser', JSON.stringify(validUser));
      navigate('/dashboard');
    } else {
      setError('Invalid email or password!');
    }
  };

  return (
    <div className="auth">
      <div className="auth-box">
        <h1>Nexora<span>.</span></h1>
        <h2>Welcome Back!</h2>
        <p>Login to continue to your workspace.</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit">Login</button>
        </form>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
