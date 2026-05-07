import { useEffect, useMemo, useRef, useState } from 'react';
import { AnalysisScreen } from './components/AnalysisScreen';
import { Decorations } from './components/Decorations';
import { PathTimeline } from './components/PathTimeline';
import { QuestionScreen } from './components/QuestionScreen';
import { ResultScreen } from './components/ResultScreen';
import { StartScreen } from './components/StartScreen';
import { questions, reasons } from './data/quizContent';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import type { QuizStep } from './types';
import styles from './App.module.css';
import backgroundSong from '../song/pink+white.m4a';

const ANALYSIS_INTERVAL = 850;
const FINAL_ANALYSIS_DELAY = 3900;
const ANSWER_DELAY = 520;

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [step, setStep] = useState<QuizStep>('start');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [analysisVisibleCount, setAnalysisVisibleCount] = useState(0);
  const [analysisProgress, setAnalysisProgress] = useState(98);
  const [activeReasonIndex, setActiveReasonIndex] = useState(16);
  const [expandedReasons, setExpandedReasons] = useState<string[]>([]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.loop = true;
    audio.volume = 0.42;
  }, []);

  useEffect(() => {
    if (step !== 'analysis') {
      return undefined;
    }

    if (prefersReducedMotion) {
      setAnalysisVisibleCount(4);
      setAnalysisProgress(100);
      const timeout = window.setTimeout(() => setStep('result'), 450);
      return () => window.clearTimeout(timeout);
    }

    setAnalysisVisibleCount(0);
    setAnalysisProgress(98);

    const lineInterval = window.setInterval(() => {
      setAnalysisVisibleCount((current) => Math.min(current + 1, 4));
    }, ANALYSIS_INTERVAL);

    const progressInterval = window.setInterval(() => {
      setAnalysisProgress((current) => Math.min(current + 1, 100));
    }, 420);

    const finishTimeout = window.setTimeout(() => {
      window.clearInterval(lineInterval);
      window.clearInterval(progressInterval);
      setAnalysisProgress(100);
      setAnalysisVisibleCount(4);
      setStep('result');
    }, FINAL_ANALYSIS_DELAY);

    return () => {
      window.clearInterval(lineInterval);
      window.clearInterval(progressInterval);
      window.clearTimeout(finishTimeout);
    };
  }, [prefersReducedMotion, step]);

  const currentQuestion = useMemo(() => questions[questionIndex], [questionIndex]);

  const ensureBackgroundMusic = () => {
    const audio = audioRef.current;

    if (!audio || !audio.paused) {
      return;
    }

    void audio.play().catch(() => {
      // Playback can still be blocked until a browser accepts the gesture.
    });
  };

  const handleStart = () => {
    ensureBackgroundMusic();
    setStep('question');
    setQuestionIndex(0);
    setSelectedAnswers({});
    setExpandedReasons([]);
    setActiveReasonIndex(16);
  };

  const handleBack = () => {
    if (questionIndex === 0) {
      setStep('start');
      return;
    }

    setQuestionIndex((current) => current - 1);
  };

  const handleSelectAnswer = (answerId: string) => {
    if (selectedAnswers[questionIndex] === answerId) {
      return;
    }

    setSelectedAnswers((current) => ({
      ...current,
      [questionIndex]: answerId,
    }));

    const delay = prefersReducedMotion ? 80 : ANSWER_DELAY;
    window.setTimeout(() => {
      const isLastQuestion = questionIndex === questions.length - 1;

      if (isLastQuestion) {
        setStep('analysis');
        return;
      }

      setQuestionIndex((current) => current + 1);
    }, delay);
  };

  const handleShuffleReason = () => {
    const currentReason = reasons[activeReasonIndex];
    const availableIndexes = reasons
      .map((_, index) => index)
      .filter((index) => index !== activeReasonIndex);
    const nextIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];

    setActiveReasonIndex(nextIndex);
    setExpandedReasons((current) => {
      const reasonToAppend = reasons[nextIndex];
      if (reasonToAppend === currentReason || current.includes(reasonToAppend)) {
        return current;
      }

      return [...current, reasonToAppend].slice(-6);
    });
  };

  return (
    <main className={styles.pageShell}>
      <audio ref={audioRef} src={backgroundSong} preload="auto" aria-hidden="true" />
      <Decorations />
      <div className={styles.mobileFrame}>
        <div className={styles.screen}>
          <div className={styles.transitionLayer} key={`${step}-${questionIndex}-${activeReasonIndex}`}>
            {step === 'start' ? (
              <div className={styles.stack}>
                <StartScreen onStart={handleStart} />
                <PathTimeline currentStep="start" />
              </div>
            ) : null}

            {step === 'question' ? (
              <div className={styles.stack}>
                <QuestionScreen
                  question={currentQuestion}
                  questionIndex={questionIndex}
                  totalQuestions={questions.length}
                  selectedAnswerId={selectedAnswers[questionIndex] ?? null}
                  onBack={handleBack}
                  onSelectAnswer={handleSelectAnswer}
                />
                <PathTimeline currentStep="question" />
              </div>
            ) : null}

            {step === 'analysis' ? (
              <div className={styles.stack}>
                <AnalysisScreen visibleCount={analysisVisibleCount} progress={analysisProgress} />
                <PathTimeline currentStep="analysis" />
              </div>
            ) : null}

            {step === 'result' ? (
              <ResultScreen
                activeReasonIndex={activeReasonIndex}
                expandedReasons={expandedReasons}
                onShuffleReason={handleShuffleReason}
              />
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}
