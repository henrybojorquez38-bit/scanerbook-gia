import { useState, useEffect, useRef, useCallback } from 'react';
import type { ReadAloudStatus } from './useReadAloud';

export type ReaderActivityLevel = 'Reposo' | 'Lectura' | 'Flujo activo';

export interface ReaderTelemetry {
  bitrateKbps: number;
  activityLevel: ReaderActivityLevel;
  scrollVelocity: number;
  eventsPerMin: number;
  signalStrength: 1 | 2 | 3 | 4;
}

interface UseReaderTelemetryOptions {
  readAloudStatus: ReadAloudStatus;
  activeSlug: string;
}

export function useReaderTelemetry({
  readAloudStatus,
  activeSlug,
}: UseReaderTelemetryOptions): ReaderTelemetry {
  const [telemetry, setTelemetry] = useState<ReaderTelemetry>({
    bitrateKbps: 0.42,
    activityLevel: 'Reposo',
    scrollVelocity: 0,
    eventsPerMin: 0,
    signalStrength: 1,
  });

  const lastScrollYRef = useRef<number>(
    typeof window !== 'undefined' ? window.scrollY : 0
  );
  const scrollImpulseRef = useRef<number>(0);
  const interactionImpulseRef = useRef<number>(0);
  const eventTimestampsRef = useRef<number[]>([]);
  const readAloudRef = useRef<ReadAloudStatus>(readAloudStatus);

  readAloudRef.current = readAloudStatus;

  const registerImpulse = useCallback((amount: number) => {
    const now = Date.now();
    eventTimestampsRef.current.push(now);
    interactionImpulseRef.current = Math.min(
      12,
      interactionImpulseRef.current + amount
    );
  }, []);

  // Register navigation impulse whenever article changes
  useEffect(() => {
    registerImpulse(3.2);
  }, [activeSlug, registerImpulse]);

  // Listen to real reader scroll, click, and keyboard events
  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollYRef.current);
      lastScrollYRef.current = currentY;
      if (delta > 0) {
        scrollImpulseRef.current = Math.min(
          1800,
          scrollImpulseRef.current + delta * 1.4
        );
      }
    };

    const onPointerDown = () => {
      registerImpulse(1.45);
    };

    const onKeyDown = () => {
      registerImpulse(0.95);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('keydown', onKeyDown, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [registerImpulse]);

  // Sample and decay every 250ms for smooth real-time HUD updates
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      eventTimestampsRef.current = eventTimestampsRef.current.filter(
        (ts) => now - ts <= 60000
      );

      // Exponential decay of impulses
      scrollImpulseRef.current *= 0.68;
      interactionImpulseRef.current *= 0.78;
      if (scrollImpulseRef.current < 2) scrollImpulseRef.current = 0;
      if (interactionImpulseRef.current < 0.02) interactionImpulseRef.current = 0;

      const scrollContrib = Math.min(6.4, scrollImpulseRef.current / 140);
      const interactionContrib = interactionImpulseRef.current;
      const speechContrib =
        readAloudRef.current === 'playing'
          ? 2.4
          : readAloudRef.current === 'paused'
          ? 0.35
          : 0;

      // Baseline standby synaptic rate (0.42 kbps) + live reader activity
      const totalBitrate = Number(
        (0.42 + scrollContrib + interactionContrib + speechContrib).toFixed(2)
      );

      let activityLevel: ReaderActivityLevel = 'Reposo';
      let signalStrength: 1 | 2 | 3 | 4 = 1;

      if (totalBitrate >= 4.2) {
        activityLevel = 'Flujo activo';
        signalStrength = 4;
      } else if (totalBitrate >= 1.8) {
        activityLevel = 'Flujo activo';
        signalStrength = 3;
      } else if (totalBitrate >= 0.85) {
        activityLevel = 'Lectura';
        signalStrength = 2;
      }

      setTelemetry({
        bitrateKbps: totalBitrate,
        activityLevel,
        scrollVelocity: Math.round(scrollImpulseRef.current),
        eventsPerMin: eventTimestampsRef.current.length,
        signalStrength,
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return telemetry;
}
