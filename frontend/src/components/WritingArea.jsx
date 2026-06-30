import React from 'react';
import styles from './WritingArea.module.css';

export default function WritingArea({ content, onChange, onFocus }) {
  return (
    <div className={styles.container}>
      <textarea
        className={styles.textarea}
        value={content}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        placeholder="Comece a digitar os seus sentimentos. Não pare de escrever por 15 minutos..."
        autoFocus
        spellCheck="false"
      />
    </div>
  );
}
