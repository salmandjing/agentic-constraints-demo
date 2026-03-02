import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { ChatMessage as ChatMessageType } from '../../types.ts';
import { ChatMessage } from '../ChatMessage/ChatMessage.tsx';
import styles from './ChatPanel.module.css';

interface ChatPanelProps {
  variant: 'instruction' | 'constraint';
  messages: ChatMessageType[];
  vizComponent: ReactNode;
}

export function ChatPanel({ variant, messages, vizComponent }: ChatPanelProps) {
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTo({
        top: chatRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages.length]);

  const isInstruction = variant === 'instruction';

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2
          className={`${styles.headerTitle} ${isInstruction ? styles.headerTitleRed : styles.headerTitleGreen}`}
        >
          {isInstruction ? 'Instruction-Based Agent' : 'Constraint-Based Agent'}
        </h2>
        <p className={styles.headerSubtitle}>
          {isInstruction
            ? 'Long prompt, detailed rules, hope for the best'
            : 'Structured actions, guardrails, shaped probability'}
        </p>
        <div
          className={`${styles.accentBar} ${isInstruction ? styles.accentBarRed : styles.accentBarGreen}`}
        />
      </div>
      <div className={styles.chatArea} ref={chatRef}>
        {messages.length === 0 ? (
          <div className={styles.emptyState}>
            Press "Next Step" to begin the conversation...
          </div>
        ) : (
          messages.map((msg, i) => (
            <ChatMessage key={i} message={msg} index={i} />
          ))
        )}
      </div>
      <div className={styles.vizArea}>{vizComponent}</div>
    </div>
  );
}
