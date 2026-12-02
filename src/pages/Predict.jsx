import { useState } from 'react';


const ML_URL = import.meta.env.VITE_ML_URL || 'http://localhost:8000';


const emptyForm = { cgpa: '8.2', internships: '2', projects: '4', coding_score: '75' };


// FastAPI sends validation errors as { detail: [ { loc: ['body', 'cgpa'], msg: '...' } ] }
function readError(data) {
  if (Array.isArray(data.detail)) {
    return data.detail
      .map((d) => `${d.loc[d.loc.length - 1]}: ${d.msg}`)
      .join(' | ');
  }
  return data.detail || 'Something went wrong';
}


export default function Predict() {
  const [form, setForm] = useState(emptyForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);


  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }


  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    if (Object.values(form).some((v) => v === '')) {
      setError('Please fill every field');
      return;
    }
    setLoading(true);
    setSlow(false);
    const slowTimer = setTimeout(() => setSlow(true), 4000);

    try {
      const res = await fetch(`${ML_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cgpa: Number(form.cgpa),
          internships: Number(form.internships),
          projects: Number(form.projects),
          coding_score: Number(form.coding_score),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(readError(data));
      setResult(data);
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Could not reach the ML service. Is it running on ' + ML_URL + '?'
          : err.message
      );
    } finally {
      clearTimeout(slowTimer);
      setSlow(false);
      setLoading(false);
    }
  }


  const percent = result ? Math.round(result.placed_probability * 100) : 0;


  return (
    <main className='container'>
      <div className='split-page'>
        <div className='split-left'>
          <span className='hero-pill'>FastAPI · scikit-learn</span>
          <h1>Placement Predictor</h1>
          <p className='muted'>
            Demo only. The model is trained on made-up data. Never use a model like this
            to make real decisions about people.
          </p>

          <form className='form' onSubmit={handleSubmit}>
            <label>CGPA (0 to 10)
              <input
                type='number'
                step='0.1'
                name='cgpa'
                value={form.cgpa}
                onChange={handleChange}
              />
            </label>
            <label>Internships (whole number)
              <input
                type='number'
                name='internships'
                value={form.internships}
                onChange={handleChange}
              />
            </label>
            <label>Projects (whole number)
              <input
                type='number'
                name='projects'
                value={form.projects}
                onChange={handleChange}
              />
            </label>
            <label>Coding score (0 to 100)
              <input
                type='number'
                name='coding_score'
                value={form.coding_score}
                onChange={handleChange}
              />
            </label>
            <button type='submit' disabled={loading}>
              {loading ? 'Predicting...' : 'Predict'}
            </button>
          </form>
          {loading && slow && (
            <p className='muted'>
              Waking up the server (free hosting sleeps when idle). This can take up to a minute...
            </p>
          )}

          {error && <p role='alert' className='error'>{error}</p>}

          {result && (
            <article className='card result'>
              <h2>{percent}% chance: {result.label}</h2>
              <div className='bar'>
                <div className='bar-fill' style={{ width: `${percent}%` }} />
              </div>
              <p className='muted'>Answered by model {result.model_version}</p>
            </article>
          )}
        </div>

        <aside className='split-right'>
          <div className='aside-card aside-teal'>
            <span className='badge'>Live Microservice</span>
            <h2>How the Predictor Works</h2>
            <p>
              Your inputs are validated with Pydantic and scored in real time by our containerized
              Python ML service.
            </p>
            <ul className='aside-list'>
              <li><strong>CGPA:</strong> Academic scale from 0.0 to 10.0</li>
              <li><strong>Internships:</strong> Completed industry internships</li>
              <li><strong>Projects:</strong> Hands-on portfolio builds</li>
              <li><strong>Coding Score:</strong> Assessment score from 0 to 100</li>
            </ul>
          </div>
          <div className='aside-card aside-aqua'>
            <h3>Responsible AI Note</h3>
            <p className='muted'>
              This model is trained on synthetic CampusConnect data for classroom MLOps demos—never
              use it for real hiring or admissions decisions.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
