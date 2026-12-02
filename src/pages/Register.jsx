import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <main className='container'>
      <div className='split-page'>
        <div className='split-left'>
          <span className='hero-pill'>Join CampusConnect</span>
          <h1>Create account</h1>
          <p className='muted'>Get started in seconds to RSVP to events across campus.</p>
          <form className='form' onSubmit={handleSubmit}>
            <label>Name
              <input value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>Email
              <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label>Password (at least 8 characters)
              <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>
            {error && <p role='alert' className='error'>{error}</p>}
            <button type='submit' disabled={saving}>{saving ? 'Creating...' : 'Register'}</button>
            <p>Already have an account? <Link to='/login'>Login</Link></p>
          </form>
        </div>

        <aside className='split-right'>
          <div className='aside-card aside-aqua'>
            <span className='badge'>Student Membership</span>
            <h2>Why Sign Up?</h2>
            <p className='muted'>
              Your CampusConnect account keeps all your club registrations and seat confirmations
              in one place.
            </p>
            <ul className='aside-list'>
              <li>Instant RSVP for Tech, Cultural &amp; Sports events</li>
              <li>Track remaining seats in real time</li>
              <li>Cancel or update your RSVP anytime</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}

