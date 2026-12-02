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
      <div className='bento-grid'>
        <section className='bento-tile bento-form-tile'>
          <span className='hero-pill'>Join CampusConnect</span>
          <h1>Create account</h1>
          <p className='muted'>Get started in seconds to RSVP to events across campus.</p>
          <form className='bento-form' onSubmit={handleSubmit}>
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
            <p className='bento-switch'>Already have an account? <Link to='/login'>Login</Link></p>
          </form>
        </section>

        <section className='bento-tile aside-teal bento-wide'>
          <span className='badge'>Student Membership</span>
          <h2>Why Sign Up?</h2>
          <p>
            Your CampusConnect account keeps all your club registrations and seat confirmations
            in one place.
          </p>
          <ul className='aside-list'>
            <li>Instant RSVP for Tech, Cultural &amp; Sports events</li>
            <li>Track remaining seats in real time</li>
            <li>Cancel or update your RSVP anytime</li>
          </ul>
        </section>

        <section className='bento-tile aside-aqua bento-half'>
          <span className='bento-kicker'>Campus Clubs</span>
          <h3>Events Every Week</h3>
          <p className='muted'>Workshops, hackathons, cultural fests, and sports meets in one feed.</p>
          <Link to='/events' className='card-cta'>Browse Events →</Link>
        </section>

        <section className='bento-tile bento-white bento-half'>
          <span className='badge'>FastAPI ML</span>
          <h3>Placement Predictor</h3>
          <p className='muted'>Try our live scikit-learn placement probability demo anytime.</p>
          <Link to='/predict' className='bento-link'>Open Predictor →</Link>
        </section>
      </div>
    </main>
  );
}

