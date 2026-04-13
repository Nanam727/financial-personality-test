import { useState, useEffect, useCallback } from 'react';
import { QuizPage } from './components/QuizPage';
import { ResultPage } from './components/ResultPage';
import type { PersonalityResult } from './types';
import { loadResult, clearResult } from './utils/storage';

type AppView = 'quiz' | 'result';

function App() {
  const [view, setView] = useState<AppView>('quiz');
  const [result, setResult] = useState<PersonalityResult | null>(null);

  useEffect(() => {
    const saved = loadResult();
    if (saved) {
      setResult(saved);
      setView('result');
    }
  }, []);

  const handleComplete = useCallback((newResult: PersonalityResult) => {
    setResult(newResult);
    setView('result');
  }, []);

  const handleRestart = useCallback(() => {
    clearResult();
    setResult(null);
    setView('quiz');
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
      {view === 'quiz' && <QuizPage onComplete={handleComplete} />}
      {view === 'result' && result && <ResultPage result={result} onRestart={handleRestart} />}
    </div>
  );
}

export default App;
