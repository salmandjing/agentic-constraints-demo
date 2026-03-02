import { useEffect, useState } from 'react';
import styles from './BottomControls.module.css';

interface BottomControlsProps {
  onNextStep: () => void;
  isAutoPlaying: boolean;
  onToggleAutoPlay: () => void;
  concept: string;
  canAdvance: boolean;
}

export function BottomControls({
  onNextStep,
  isAutoPlaying,
  onToggleAutoPlay,
  concept,
  canAdvance,
}: BottomControlsProps) {
  const isQuote = concept.startsWith('"') || concept.startsWith('\u201c');
  const [displayConcept, setDisplayConcept] = useState(concept);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (concept !== displayConcept) {
      setAnimKey((k) => k + 1);
      setDisplayConcept(concept);
    }
  }, [concept, displayConcept]);

  return (
    <footer className={styles.strip}>
      <div className={styles.conceptArea}>
        {displayConcept ? (
          <p
            key={animKey}
            className={`${styles.conceptText} ${isQuote ? styles.conceptQuote : ''}`}
          >
            {displayConcept}
          </p>
        ) : (
          <p className={styles.conceptEmpty}>
            Press Space or click Next to begin
          </p>
        )}
      </div>
      <div className={styles.controls}>
        <button
          className={styles.nextBtn}
          onClick={onNextStep}
          disabled={!canAdvance}
        >
          Next
        </button>
        <div className={styles.autoPlayToggle} onClick={onToggleAutoPlay}>
          <div
            className={`${styles.toggle} ${isAutoPlaying ? styles.toggleActive : ''}`}
          >
            <div
              className={`${styles.toggleKnob} ${isAutoPlaying ? styles.toggleKnobActive : ''}`}
            />
          </div>
        </div>
        <span className={styles.keyHint}>Space / →</span>
      </div>
    </footer>
  );
}
