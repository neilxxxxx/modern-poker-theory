import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';
import { useCopy } from '../i18n/useLocale';

export function Register() {
  const { user, register } = useAuth();
  const copy = useCopy().auth;
  const navigate = useNavigate();
  const [inviteCode, setInviteCode] = useState('');
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/learn" replace />;

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register({ inviteCode, nickname, password });
      navigate('/learn');
    } catch (error) {
      setError(error instanceof Error ? error.message : copy.registrationFailed);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="max-w-md mx-auto px-4 py-16">
      <div className="bg-[#162b1a] border border-[#2a4a30] rounded-xl p-6 space-y-5">
        <div>
          <h1 className="text-[#f0ebe0] text-2xl font-bold">{copy.registerTitle}</h1>
          <p className="text-[#9db89f] text-sm mt-1">{copy.registerSubtitle}</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm text-[#9db89f]">
            {copy.inviteCode}
            <input
              value={inviteCode}
              onChange={event => setInviteCode(event.target.value)}
              required
              autoComplete="one-time-code"
              placeholder="MPT-8KQ4-X7ZD"
              className="mt-1 w-full bg-[#0d1f13] border border-[#2a4a30] rounded-lg px-3 py-2 text-[#f0ebe0] focus:outline-none focus:border-[#c9a227]"
            />
          </label>
          <label className="block text-sm text-[#9db89f]">
            {copy.nickname}
            <input
              value={nickname}
              onChange={event => setNickname(event.target.value)}
              required
              autoComplete="username"
              className="mt-1 w-full bg-[#0d1f13] border border-[#2a4a30] rounded-lg px-3 py-2 text-[#f0ebe0] focus:outline-none focus:border-[#c9a227]"
            />
          </label>
          <label className="block text-sm text-[#9db89f]">
            {copy.password}
            <input
              type="password"
              value={password}
              onChange={event => setPassword(event.target.value)}
              required
              autoComplete="new-password"
              className="mt-1 w-full bg-[#0d1f13] border border-[#2a4a30] rounded-lg px-3 py-2 text-[#f0ebe0] focus:outline-none focus:border-[#c9a227]"
            />
          </label>

          {error && <div className="text-sm text-red-300 bg-red-900/20 border border-red-700 rounded-lg px-3 py-2">{error}</div>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 bg-[#c9a227] hover:bg-[#e8c347] disabled:bg-[#2a4a30] disabled:text-[#9db89f] text-black font-bold rounded-lg transition-colors"
          >
            {submitting ? copy.creatingAccount : copy.registerAction}
          </button>
        </form>

        <p className="text-[#9db89f] text-sm text-center">
          {copy.alreadyRegistered} <Link to="/login" className="text-[#c9a227] hover:underline">{copy.loginAction}</Link>
        </p>
      </div>
    </main>
  );
}
