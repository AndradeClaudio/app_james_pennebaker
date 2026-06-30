import React, { useState, useEffect } from 'react';
import Timer from './components/Timer';
import WritingArea from './components/WritingArea';
import { useActivityMonitor } from './hooks/useActivityMonitor';
import styles from './App.module.css';

const SESSION_DURATION = 15 * 60; // 15 minutos em segundos

export default function App() {
  const [sessionState, setSessionState] = useState('intro'); // intro, active, completed
  const [timeLeft, setTimeLeft] = useState(SESSION_DURATION);
  const [content, setContent] = useState('');
  
  const { registerActivity } = useActivityMonitor(sessionState === 'active');

  useEffect(() => {
    let timer;
    if (sessionState === 'active' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft <= 0 && sessionState === 'active') {
      setSessionState('completed');
    }
    return () => clearInterval(timer);
  }, [sessionState, timeLeft]);

  const handleStart = () => {
    setSessionState('active');
    setTimeLeft(SESSION_DURATION);
    setContent('');
  };

  const handleContentChange = (val) => {
    setContent(val);
    if (sessionState === 'active') {
      registerActivity();
    }
  };

  return (
    <div className={styles.appContainer}>
      {sessionState === 'intro' && (
        <div className={styles.introScreen}>
          <h1 className={styles.title}>Escrita Terapêutica</h1>
          <p className={styles.subtitle}>
            Escreva continuamente por 15 minutos. Expresse seus sentimentos mais profundos.
            Se você parar por mais de 5 segundos, um alerta sonoro irá tocar para forçá-lo a continuar.
          </p>
          <button className={styles.startButton} onClick={handleStart}>
            Começar Sessão
          </button>
        </div>
      )}

      {sessionState === 'active' && (
        <>
          <Timer timeLeft={timeLeft} isActive={true} />
          <WritingArea 
            content={content} 
            onChange={handleContentChange} 
            onFocus={registerActivity} 
          />
        </>
      )}

      {sessionState === 'completed' && (
        <div className={styles.completionScreen}>
          <h1 className={styles.title}>Sessão Concluída</h1>
          <p className={styles.subtitle}>
            Muito bem. O exercício terminou. Você pode revisar seus sentimentos abaixo.
          </p>
          <WritingArea 
            content={content} 
            onChange={setContent} 
            onFocus={() => {}} 
          />
          <button className={styles.startButton} onClick={() => setSessionState('intro')} style={{marginTop: '2rem'}}>
            Voltar ao Início
          </button>
        </div>
      )}
    </div>
  );
}
