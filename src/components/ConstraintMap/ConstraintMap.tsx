import type { Constraint, ConstraintState } from '../../types.ts';
import styles from './ConstraintMap.module.css';

interface ConstraintMapProps {
  constraints: Constraint[];
  states: Record<string, ConstraintState>;
}

export function ConstraintMap({ constraints, states }: ConstraintMapProps) {
  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <span className={styles.titleIcon}>◆</span>
        Constraint Map
      </div>
      <div className={styles.grid}>
        {constraints.map((c) => {
          const state = states[c.id] ?? 'inactive';
          const cardClass = [
            styles.card,
            state === 'active' ? styles.cardActive : '',
            state === 'blocking' ? styles.cardBlocking : '',
          ]
            .filter(Boolean)
            .join(' ');

          const dotClass = [
            styles.statusDot,
            state === 'inactive' ? styles.dotInactive : '',
            state === 'active' ? styles.dotActive : '',
            state === 'blocking' ? styles.dotBlocking : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <div key={c.id} className={cardClass}>
              <span className={dotClass} />
              {c.label}
              {state === 'blocking' && (
                <span className={styles.blockLabel}>Blocked</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
