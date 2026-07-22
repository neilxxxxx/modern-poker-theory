import { Link, useLocation } from 'react-router-dom';
import { useProgressStore } from '../../store/progressStore';
import { getLevelForXP } from '../../types';
import { useCopy, useLocale } from '../../i18n/useLocale';
import { getLocalizedLevelName } from '../../data/levels';
import { useAuth } from '../../auth/useAuth';
import { getAuthNavState } from '../../auth/navState';

export function Navbar() {
  const { xp, streakDays } = useProgressStore();
  const level = getLevelForXP(xp);
  const location = useLocation();
  const { locale, setLocale } = useLocale();
  const copy = useCopy();
  const { user, loading, logout, progressMigrated, clearProgressMigrated } = useAuth();
  const authNav = getAuthNavState(user);
  const levelName = getLocalizedLevelName(locale, level.level);

  const navLinks = [
    { to: '/', label: copy.nav.home },
    { to: '/learn', label: copy.nav.learn },
    { to: '/tools', label: copy.nav.tools },
    { to: '/progress', label: copy.nav.progress },
    { to: '/reference', label: copy.nav.reference },
  ];

  const nextLocale = locale === 'en' ? 'zh' : 'en';

  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#0d1f13]/95 backdrop-blur border-b border-[#2a4a30]">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="text-xl">🃏</span>
          <span className="font-bold text-[#c9a227] hidden sm:block">MPT Academy</span>
        </Link>

        <div className="flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? 'bg-[#c9a227] text-black'
                  : 'text-[#9db89f] hover:text-[#f0ebe0] hover:bg-[#162b1a]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLocale(nextLocale)}
            className="px-2.5 py-1 rounded-full border border-[#2a4a30] text-[#9db89f] hover:text-[#f0ebe0] hover:border-[#c9a227]/60 text-xs font-semibold transition-colors"
            aria-label={locale === 'en' ? copy.nav.switchToChinese : copy.nav.switchToEnglish}
          >
            {locale === 'en' ? '中文' : 'EN'}
          </button>

          {streakDays > 0 && (
            <div className="flex items-center gap-1 text-sm">
              <span>🔥</span>
              <span className="text-[#fb923c] font-bold">{streakDays}</span>
            </div>
          )}
          <Link to="/progress" className="flex items-center gap-1.5 bg-[#162b1a] border border-[#2a4a30] rounded-full px-3 py-1 hover:border-[#c9a227] transition-colors">
            <span className="text-[#c9a227] text-sm font-bold">{xp.toLocaleString()} {copy.common.xp}</span>
            <span className="text-[#9db89f] text-xs hidden sm:block">· {levelName}</span>
          </Link>

          {!loading && (
            <div className="flex items-center gap-2 border-l border-[#2a4a30] pl-2">
              {authNav.showLogin && <Link to="/login" className="text-[#9db89f] hover:text-[#f0ebe0] text-sm font-medium">{copy.nav.login}</Link>}
              {authNav.showRegister && <Link to="/register" className="px-2.5 py-1 rounded-lg bg-[#c9a227] hover:bg-[#e8c347] text-black text-sm font-bold transition-colors">{copy.nav.register}</Link>}
              {authNav.nickname && <span className="text-[#f0ebe0] text-sm font-medium max-w-24 truncate">{authNav.nickname}</span>}
              {authNav.showLogout && (
                <button
                  type="button"
                  onClick={() => void logout()}
                  className="text-[#9db89f] hover:text-[#f0ebe0] text-sm font-medium"
                >
                  {copy.nav.logout}
                </button>
              )}
            </div>
          )}
        </div>
        </div>
      </nav>
      {progressMigrated && (
        <div role="status" className="bg-[#162b1a] border-b border-[#2a4a30] text-[#f0ebe0]">
          <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-3 text-sm">
            <span>{copy.auth.migrationSuccess}</span>
            <button type="button" onClick={clearProgressMigrated} className="text-[#c9a227] hover:underline font-medium">
              {copy.auth.dismiss}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
