import { useState, useRef, useCallback } from 'react';
import { QUESTIONS, TOTAL_QUESTIONS } from '../data/questions';
import type { QuestionConfig, PersonalityResult } from '../types';
import { computeDimensions, classifyPersonality } from '../utils/scoring';
import { saveResult } from '../utils/storage';

interface QuizPageProps {
  onComplete: (result: PersonalityResult) => void;
}

export function QuizPage({ onComplete }: QuizPageProps) {
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(TOTAL_QUESTIONS).fill(null));
  const [showError, setShowError] = useState(false);
  const questionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleSelect = useCallback((questionIndex: number, optionIndex: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[questionIndex] = optionIndex;
      return next;
    });
    setShowError(false);
  }, []);

  const scrollToFirstUnanswered = useCallback(() => {
    const firstUnanswered = answers.findIndex((a) => a === null);
    if (firstUnanswered !== -1 && questionRefs.current[firstUnanswered]) {
      questionRefs.current[firstUnanswered]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [answers]);

  const handleSubmit = useCallback(() => {
    const unansweredCount = answers.filter((a) => a === null).length;
    if (unansweredCount > 0) {
      setShowError(true);
      scrollToFirstUnanswered();
      return;
    }

    const dimensions = computeDimensions(QUESTIONS, answers);
    const { primaryType, secondaryType } = classifyPersonality(dimensions, answers);

    const result: PersonalityResult = {
      dimensions,
      primaryType,
      secondaryType,
      timestamp: new Date().toISOString(),
    };

    saveResult(result);
    onComplete(result);
  }, [answers, onComplete, scrollToFirstUnanswered]);

  const answeredCount = answers.filter((a) => a !== null).length;
  const progress = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px 16px' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#1f2937', marginBottom: '8px' }}>
          财务性格测试
        </h1>
        <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.6 }}>
          20 道题，帮助您了解自己的风险偏好、投资目标与理财风格。请根据您的真实想法作答。
        </p>
      </div>

      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          backgroundColor: 'rgba(255,255,255,0.95)',
          padding: '12px 0',
          marginBottom: '16px',
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '14px', color: '#374151' }}>
            进度: {answeredCount}/{TOTAL_QUESTIONS}
          </span>
          <span style={{ fontSize: '14px', fontWeight: 500, color: '#3b82f6' }}>{progress}%</span>
        </div>
        <div style={{ height: '4px', backgroundColor: '#e5e7eb', borderRadius: '2px' }}>
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              backgroundColor: '#3b82f6',
              borderRadius: '2px',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {showError && (
        <div
          style={{
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '8px',
            padding: '12px 16px',
            marginBottom: '16px',
            color: '#dc2626',
            fontSize: '14px',
          }}
        >
          还有 {answers.filter((a) => a === null).length} 道题未回答，请先完成所有题目
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {QUESTIONS.map((q: QuestionConfig, idx) => {
          const selected = answers[idx];
          const isUnanswered = selected === null && showError;

          return (
            <div
              key={q.id}
              ref={(el) => (questionRefs.current[idx] = el)}
              style={{
                backgroundColor: '#fff',
                borderRadius: '12px',
                padding: '20px',
                border: isUnanswered ? '2px solid #ef4444' : '1px solid #e5e7eb',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    backgroundColor: selected !== null ? '#3b82f6' : '#e5e7eb',
                    color: selected !== null ? '#fff' : '#6b7280',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  {q.id}
                </span>
                <h3 style={{ fontSize: '16px', fontWeight: 500, color: '#1f2937', lineHeight: 1.5 }}>
                  {q.title}
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '40px' }}>
                {q.options.map((opt, optIdx) => (
                  <button
                    key={optIdx}
                    onClick={() => handleSelect(idx, optIdx)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      border: selected === optIdx ? '2px solid #3b82f6' : '1px solid #d1d5db',
                      backgroundColor: selected === optIdx ? '#eff6ff' : '#fff',
                      color: selected === optIdx ? '#1d4ed8' : '#374151',
                      fontSize: '14px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: '32px', textAlign: 'center' }}>
        <button
          onClick={handleSubmit}
          style={{
            padding: '14px 48px',
            fontSize: '16px',
            fontWeight: 600,
            color: '#fff',
            backgroundColor: answeredCount === TOTAL_QUESTIONS ? '#3b82f6' : '#9ca3af',
            border: 'none',
            borderRadius: '8px',
            cursor: answeredCount === TOTAL_QUESTIONS ? 'pointer' : 'not-allowed',
            transition: 'background-color 0.2s ease',
          }}
          disabled={answeredCount !== TOTAL_QUESTIONS}
        >
          提交测试
        </button>
        {answeredCount !== TOTAL_QUESTIONS && (
          <p style={{ marginTop: '12px', fontSize: '13px', color: '#6b7280' }}>
            请先完成所有 {TOTAL_QUESTIONS} 道题目
          </p>
        )}
      </div>

      <p
        style={{
          marginTop: '32px',
          padding: '16px',
          backgroundColor: '#f3f4f6',
          borderRadius: '8px',
          fontSize: '12px',
          color: '#6b7280',
          textAlign: 'center',
        }}
      >
        本测试仅供参考，不作为投资建议。
      </p>
    </div>
  );
}
