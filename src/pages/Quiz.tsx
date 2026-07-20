import { useParams, Link } from 'react-router-dom';
import { getModule } from '../data/modules';
import { getQuiz } from '../data/quizzes';
import { useCopy, useLocale } from '../i18n/LocaleProvider';
import { useProgressStore } from '../store/progressStore';
import { QuizEngine } from '../components/quiz/QuizEngine';

export function Quiz() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const { locale } = useLocale();
  const copy = useCopy();
  const { completedLessons } = useProgressStore();

  const module = getModule(locale, moduleId ?? '');
  const questions = getQuiz(locale, moduleId ?? '');

  if (!module) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">😕</div>
        <h1 className="text-[#f0ebe0] text-2xl font-bold mb-4">{copy.quiz.moduleNotFound}</h1>
        <Link to="/learn" className="text-[#c9a227] hover:underline">{copy.common.backToModules}</Link>
      </div>
    );
  }

  const allLessonsComplete = module.lessons.every(l => completedLessons.includes(l.id));

  if (!allLessonsComplete) {
    const remaining = module.lessons.filter(l => !completedLessons.includes(l.id));
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">📚</div>
        <h1 className="text-[#f0ebe0] text-2xl font-bold mb-4">{copy.quiz.finishLessonsFirst}</h1>
        <p className="text-[#9db89f] mb-6">
          {copy.quiz.finishLessonsBody(module.lessons.length)}
        </p>
        <div className="bg-[#162b1a] border border-[#2a4a30] rounded-xl p-4 mb-6">
          <p className="text-[#9db89f] text-sm mb-3">{copy.quiz.remainingLessons}</p>
          <ul className="space-y-1">
            {remaining.map(l => (
              <li key={l.id} className="text-[#f0ebe0] text-sm">• {l.title}</li>
            ))}
          </ul>
        </div>
        <Link
          to={`/learn/${moduleId}`}
          className="px-6 py-3 bg-[#c9a227] hover:bg-[#e8c347] text-black font-bold rounded-xl transition-colors inline-block"
        >
          {copy.quiz.continueLessons}
        </Link>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🚧</div>
        <h1 className="text-[#f0ebe0] text-2xl font-bold mb-4">{copy.quiz.comingSoon}</h1>
        <Link to="/learn" className="text-[#c9a227] hover:underline">{copy.common.backToModules}</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Quiz header */}
      <div className="mb-8 text-center">
        <div className="text-4xl mb-2">{module.icon}</div>
        <h1 className="text-[#f0ebe0] text-2xl font-bold">{copy.quiz.headerTitle(module.title)}</h1>
        <p className="text-[#9db89f] text-sm mt-1">
          {copy.quiz.headerSubtitle(questions.length)}
        </p>
      </div>

      <QuizEngine moduleId={moduleId!} questions={questions} />
    </div>
  );
}
