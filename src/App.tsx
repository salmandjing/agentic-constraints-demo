import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { scenarios } from './data/scenarios.ts';
import { TopBar } from './components/TopBar/TopBar.tsx';
import { ChatPanel } from './components/ChatPanel/ChatPanel.tsx';
import { PromptWeightVisualizer } from './components/PromptWeightVisualizer/PromptWeightVisualizer.tsx';
import { ConstraintMap } from './components/ConstraintMap/ConstraintMap.tsx';
import { BottomControls } from './components/BottomControls/BottomControls.tsx';
import styles from './App.module.css';

const DEFAULT_WEIGHTS = { policyRules: 100, escalationSteps: 100, refundLimits: 100, greetingStyle: 100 };

function App() {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [step, setStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const autoPlayRef = useRef(false);

  const scenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];

  const instructionMessages = useMemo(() => {
    return scenario.steps.slice(0, step).flatMap(s => s.instructionMessages);
  }, [scenario, step]);

  const constraintMessages = useMemo(() => {
    return scenario.steps.slice(0, step).flatMap(s => s.constraintMessages);
  }, [scenario, step]);

  const currentStepData = step > 0 ? scenario.steps[step - 1] : null;
  const weights = currentStepData?.promptWeights ?? DEFAULT_WEIGHTS;
  const constraintStates = currentStepData?.constraintStates ?? {};
  const concept = currentStepData?.concept ?? '';
  const canAdvance = step < scenario.steps.length;

  const reset = useCallback(() => {
    setStep(0);
    setAutoPlay(false);
    autoPlayRef.current = false;
  }, []);

  const advance = useCallback(() => {
    setStep((prev) => {
      const s = scenarios.find((sc) => sc.id === scenarioId) ?? scenarios[0];
      if (prev + 1 > s.steps.length) return prev;
      return prev + 1;
    });
  }, [scenarioId]);

  const handleScenarioChange = useCallback(
    (id: string) => {
      setScenarioId(id);
      reset();
    },
    [reset],
  );

  const toggleAutoPlay = useCallback(() => {
    setAutoPlay((prev) => {
      autoPlayRef.current = !prev;
      return !prev;
    });
  }, []);

  // Auto-play timer
  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      if (!autoPlayRef.current) return;
      setStep((prev) => {
        const s = scenarios.find((sc) => sc.id === scenarioId) ?? scenarios[0];
        if (prev >= s.steps.length) {
          setAutoPlay(false);
          autoPlayRef.current = false;
          return prev;
        }
        return prev + 1;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [autoPlay, scenarioId]);

  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        advance();
      } else if (e.key === 'r' || e.key === 'R') {
        reset();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [advance, reset]);

  return (
    <div className={styles.app}>
      <TopBar
        scenarios={scenarios}
        currentScenarioId={scenarioId}
        onScenarioChange={handleScenarioChange}
        onReset={reset}
        currentStep={step}
        totalSteps={scenario.steps.length}
      />
      <main className={styles.main}>
        <div className={styles.panelWrapper}>
          <ChatPanel
            variant="instruction"
            messages={instructionMessages}
            vizComponent={
              <PromptWeightVisualizer weights={weights} step={step} />
            }
          />
        </div>
        <div className={styles.panelWrapper}>
          <ChatPanel
            variant="constraint"
            messages={constraintMessages}
            vizComponent={
              <ConstraintMap
                constraints={scenario.constraints}
                states={constraintStates}
              />
            }
          />
        </div>
      </main>
      <BottomControls
        onNextStep={advance}
        isAutoPlaying={autoPlay}
        onToggleAutoPlay={toggleAutoPlay}
        concept={concept}
        canAdvance={canAdvance}
      />
    </div>
  );
}

export default App;
