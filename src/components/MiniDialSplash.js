'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import sdk from '@farcaster/miniapp-sdk';
import styles from './MiniDialSplash.module.css';
import { useFarcasterMiniApp } from '@/providers/FarcasterProvider';

const KEYS = [
  '1','2','3',
  '4','5','6',
  '7','8','9',
  '*','0','#',
];

const DIAL_SEQUENCE = ['1','6','0','1','6','8','8','7','4','3','3'];

function detectMiniAppShell() {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    return window.self !== window.top || Boolean(window.ReactNativeWebView);
  } catch {
    return true;
  }
}

const subscribeToShell = () => () => {};
const getServerShell = () => false;

export function MiniDialSplash({ children }) {
  const force = process.env.NEXT_PUBLIC_FORCE_MINI_SPLASH === 'true';
  const { isMiniApp, isReady, setReady } = useFarcasterMiniApp();
  const [sdkContextAvailable, setSdkContextAvailable] = useState(force);
  const hostEnvironmentDetected = useSyncExternalStore(
    subscribeToShell,
    detectMiniAppShell,
    getServerShell,
  );
  const enabled = isMiniApp || sdkContextAvailable || hostEnvironmentDetected || force;

  const [step, setStep] = useState(0);
  const finished = step >= DIAL_SEQUENCE.length;

  useEffect(() => {
    let cancelled = false;

    sdk.context
      .then((frameContext) => {
        if (!cancelled) {
          setSdkContextAvailable(Boolean(frameContext));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSdkContextAvailable(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // 1️⃣ Drive the dialing animation ONLY
  useEffect(() => {
    if (!enabled || finished) return;

    if (step < DIAL_SEQUENCE.length) {
      const t = setTimeout(() => setStep(step + 1), 300);
      return () => clearTimeout(t);
    }

  }, [step, enabled, finished]);

  // 2️⃣ Signal readiness only once the splash is complete inside Mini App clients
  useEffect(() => {
    if (!enabled || !finished || isReady) return;

    let cancelled = false;

    async function signalReady() {
      try {
        await setReady();
      } catch (error) {
        try {
          await sdk.actions.ready();
        } catch (readyError) {
          if (!cancelled) {
            console.error('Failed to signal Mini App readiness', readyError ?? error);
          }
        }
      }
    }

    signalReady();

    return () => {
      cancelled = true;
    };
  }, [enabled, finished, isReady, setReady]);

  const activeKey = DIAL_SEQUENCE[step - 1];
  const progress = step / DIAL_SEQUENCE.length;

  return (
    <AnimatePresence mode="wait">
      {/* Splash */}
      {enabled && !finished && (
        <motion.div
          key="splash"
          className={styles.root}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
        >
          <div className={styles.progressTrack}>
            <motion.div
              className={styles.progressFill}
              animate={{ scaleX: progress }}
              transition={{ ease: 'linear', duration: 0.2 }}
            />
          </div>

          <div className={styles.dialpad}>
            {KEYS.map((key) => (
              <motion.div
                key={key}
                className={styles.key}
                animate={{
                  scale: key === activeKey ? 0.9 : 1,
                  backgroundColor:
                    key === activeKey ? 'var(--wasabi)' : 'var(--yellow)',
                }}
                transition={{ duration: 0.15 }}
              >
                {key}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* App */}
      {(!enabled || finished) && (
        <motion.div
          key="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
