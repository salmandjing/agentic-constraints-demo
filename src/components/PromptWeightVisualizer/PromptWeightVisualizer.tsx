import type { PromptWeights } from '../../types.ts';
import styles from './PromptWeightVisualizer.module.css';

interface PromptWeightVisualizerProps {
  weights: PromptWeights;
  step: number;
}

const labels: { key: keyof PromptWeights; label: string }[] = [
  { key: 'policyRules', label: 'Policy Rules' },
  { key: 'escalationSteps', label: 'Escalation Steps' },
  { key: 'refundLimits', label: 'Refund Limits' },
  { key: 'greetingStyle', label: 'Greeting Style' },
];

function getFillClass(value: number): string {
  if (value >= 70) return styles.barFillHigh;
  if (value >= 40) return styles.barFillMed;
  if (value >= 20) return styles.barFillLow;
  return styles.barFillCritical;
}

export function PromptWeightVisualizer({ weights, step }: PromptWeightVisualizerProps) {
  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <span className={styles.titleIcon}>↓</span>
        Prompt Weight Decay
      </div>
      <div className={styles.bars}>
        {labels.map(({ key, label }) => {
          const value = weights[key];
          return (
            <div key={key} className={styles.barRow}>
              <span className={styles.barLabel}>{label}</span>
              <div className={styles.barTrack}>
                <div
                  className={`${styles.barFill} ${getFillClass(value)}`}
                  style={{ width: `${value}%` }}
                />
              </div>
              <span
                className={`${styles.barValue} ${value < 30 ? styles.barValueLow : ''}`}
              >
                {value}%
              </span>
            </div>
          );
        })}
      </div>
      {step > 0 && (
        <div className={styles.contextNote}>
          Context tokens: ~{(step * 420).toLocaleString()} · Initial instructions: ~850 tokens
        </div>
      )}
    </div>
  );
}
