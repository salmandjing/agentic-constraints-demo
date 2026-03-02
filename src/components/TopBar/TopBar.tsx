import type { Scenario } from '../../types.ts';
import styles from './TopBar.module.css';

interface TopBarProps {
  scenarios: Scenario[];
  currentScenarioId: string;
  onScenarioChange: (id: string) => void;
  onReset: () => void;
  currentStep: number;
  totalSteps: number;
}

export function TopBar({
  scenarios,
  currentScenarioId,
  onScenarioChange,
  onReset,
  currentStep,
  totalSteps,
}: TopBarProps) {
  return (
    <header className={styles.topBar}>
      <h1 className={styles.title}>Constraining Agentic AI in Enterprise</h1>
      <div className={styles.controls}>
        <select
          className={styles.select}
          value={currentScenarioId}
          onChange={(e) => onScenarioChange(e.target.value)}
        >
          {scenarios.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <button className={styles.resetBtn} onClick={onReset}>
          Reset
        </button>
        <div className={styles.stepCounter}>
          <span className={styles.stepLabel}>Step</span>
          <span className={styles.stepValue}>
            {currentStep}/{totalSteps}
          </span>
        </div>
      </div>
    </header>
  );
}
