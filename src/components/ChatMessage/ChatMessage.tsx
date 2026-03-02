import type { ChatMessage as ChatMessageType } from '../../types.ts';
import styles from './ChatMessage.module.css';

interface ChatMessageProps {
  message: ChatMessageType;
  index: number;
}

export function ChatMessage({ message, index }: ChatMessageProps) {
  const isCustomer = message.role === 'customer';
  const isDrift = message.drift;
  const isBlocked = message.blocked;

  const messageClass = [
    styles.message,
    isCustomer ? styles.customer : styles.agent,
    isDrift ? styles.drift : '',
    isBlocked ? styles.blocked : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={styles.messageWrapper}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className={messageClass}>
        <div className={styles.content}>
          <span className={`${styles.roleTag} ${isCustomer ? styles.roleCustomer : styles.roleAgent}`}>
            {isCustomer ? 'Customer' : 'Agent'}
          </span>
          <div className={styles.text}>{message.text}</div>
          {isDrift && (
            <div className={styles.driftBadge}>
              <span className={styles.badgeIcon}>!</span>
              Policy Drift
              {message.driftReason && (
                <span className={styles.badgeDetail}>{message.driftReason}</span>
              )}
            </div>
          )}
          {isBlocked && (
            <div className={styles.blockedBadge}>
              <span className={styles.badgeIcon}>✓</span>
              Constraint Enforced
              {message.blockedConstraint && (
                <span className={styles.badgeDetail}>
                  Guardrail: {message.blockedConstraint}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
