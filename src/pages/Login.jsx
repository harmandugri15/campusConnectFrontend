import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <main className='container'>
      <div className='bento-grid'>
        <section className='bento-tile bento-form-tile'>
          <span className='hero-pill'>Student &amp; Admin Portal</span>
          <h1>Welcome Back</h1>
          <p className='muted'>Sign in to RSVP to campus events and manage your bookings.</p>
          <form className='bento-form' onSubmit={handleSubmit}>
            <label>Email
              <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label>Password
              <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>
            {error && <p role='alert' className='error'>{error}</p>}
            <button type='submit' disabled={saving}>{saving ? 'Logging in...' : 'Login'}</button>
            <p className='bento-switch'>New here? <Link to='/register'>Create an account</Link></p>
          </form>
        </section>

        <section className='bento-tile aside-teal bento-wide'>
          <span className='badge'>CampusConnect Access</span>
          <h2>Everything in One Account</h2>
          <p>
            Log in once to reserve seats, track upcoming workshops, and manage your campus schedule.
          </p>
          <ul className='aside-list'>
            <li>One-click RSVP &amp; instant seat confirmation</li>
            <li>Personal RSVP counter on the Events page</li>
            <li>Admin dashboard access for club organizers</li>
          </ul>
        </section>

        <section className='bento-tile aside-aqua bento-half'>
          <span className='bento-kicker'>Live Directory</span>
          <h3>Explore Upcoming Events</h3>
          <p className='muted'>Filter Tech, Cultural, and Sports sessions with real-time seat availability.</p>
          <Link to='/events' className='card-cta'>Browse Events →</Link>
        </section>

        <section className='bento-tile bento-white bento-half'>
          <span className='badge'>FastAPI ML</span>
          <h3>Placement Predictor</h3>
          <p className='muted'>Benchmark your CGPA, internships, projects, and coding score in seconds.</p>
          <Link to='/predict' className='bento-link'>Open Predictor →</Link>
        </section>
      </div>
    </main>
  );
}
