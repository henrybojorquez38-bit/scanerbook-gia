import { useState, useRef, useEffect, useCallback } from 'react';

export interface ReadSegment {
  id: string;
  sectionId: string;
  sectionTitle: string;
  text: string;
}

export type ReadAloudStatus = 'idle' | 'playing' | 'paused';

interface UseReadAloudOptions {
  segments: ReadSegment[];
  onEnsureSectionOpen: (sectionId: string) => void;
  onUnsupported?: () => void;
}

export function useReadAloud({
  segments,
  onEnsureSectionOpen,
  onUnsupported,
}: UseReadAloudOptions) {
  const [status, setStatus] = useState<ReadAloudStatus>('idle');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [rate, setRate] = useState<number>(1);

  const statusRef = useRef<ReadAloudStatus>('idle');
  const indexRef = useRef<number>(0);
  const rateRef = useRef<number>(1);
  const segmentsRef = useRef<ReadSegment[]>(segments);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const cancelledByControlRef = useRef<boolean>(false);

  segmentsRef.current = segments;
  rateRef.current = rate;

  const isSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const pickSpanishVoice = (): SpeechSynthesisVoice | null => {
    if (!isSupported) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    return (
      voices.find((v) => v.lang.toLowerCase().startsWith('es-es')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('es-419')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('es')) ||
      null
    );
  };

  const scrollSegmentIntoView = useCallback((segmentId: string) => {
    requestAnimationFrame(() => {
      const el = document.querySelector(`[data-read-segment="${segmentId}"]`);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < 76 || rect.bottom > window.innerHeight - 96) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  }, []);

  const speakAt = useCallback(
    (idx: number, playbackRate?: number) => {
      if (!isSupported) {
        onUnsupported?.();
        return;
      }

      const list = segmentsRef.current;
      if (idx < 0 || idx >= list.length) {
        cancelledByControlRef.current = true;
        window.speechSynthesis.cancel();
        statusRef.current = 'idle';
        setStatus('idle');
        setCurrentIndex(0);
        indexRef.current = 0;
        return;
      }

      const segment = list[idx];
      onEnsureSectionOpen(segment.sectionId);

      cancelledByControlRef.current = true;
      window.speechSynthesis.cancel();

      indexRef.current = idx;
      setCurrentIndex(idx);
      statusRef.current = 'playing';
      setStatus('playing');
      scrollSegmentIntoView(segment.id);

      const cleanText = segment.text
        .replace(/\[\d+\]/g, '')
        .replace(/\(escucharⓘ\)/g, '')
        .replace(/\s+/g, ' ')
        .trim();

      if (!cleanText) {
        speakAt(idx + 1, playbackRate);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'es-ES';
      utterance.rate = playbackRate ?? rateRef.current;
      const spanishVoice = pickSpanishVoice();
      if (spanishVoice) utterance.voice = spanishVoice;

      utterance.onend = () => {
        if (cancelledByControlRef.current) {
          return;
        }
        if (statusRef.current === 'playing') {
          speakAt(indexRef.current + 1);
        }
      };

      utterance.onerror = (event) => {
        if (
          cancelledByControlRef.current ||
          event.error === 'canceled' ||
          event.error === 'interrupted'
        ) {
          return;
        }
        statusRef.current = 'idle';
        setStatus('idle');
      };

      utteranceRef.current = utterance;
      // Short micro-delay avoids Web Speech API cancel/speak race in Chromium
      setTimeout(() => {
        cancelledByControlRef.current = false;
        window.speechSynthesis.speak(utterance);
      }, 30);
    },
    [isSupported, onEnsureSectionOpen, onUnsupported, scrollSegmentIntoView]
  );

  const findStartIndexFromScroll = useCallback((): number => {
    const list = segmentsRef.current;
    if (!list.length) return 0;

    // Inspect rendered segments in DOM to find first visible segment at/below topbar
    for (let i = 0; i < list.length; i++) {
      const el = document.querySelector(`[data-read-segment="${list[i].id}"]`);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 84) {
          return i;
        }
      }
    }
    return 0;
  }, []);

  const startFromScroll = useCallback(() => {
    const startIdx = findStartIndexFromScroll();
    speakAt(startIdx);
  }, [findStartIndexFromScroll, speakAt]);

  const pause = useCallback(() => {
    if (!isSupported || statusRef.current !== 'playing') return;
    window.speechSynthesis.pause();
    statusRef.current = 'paused';
    setStatus('paused');
  }, [isSupported]);

  const resume = useCallback(() => {
    if (!isSupported || statusRef.current !== 'paused') return;
    window.speechSynthesis.resume();
    statusRef.current = 'playing';
    setStatus('playing');
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) return;
    cancelledByControlRef.current = true;
    window.speechSynthesis.cancel();
    statusRef.current = 'idle';
    setStatus('idle');
    indexRef.current = 0;
    setCurrentIndex(0);
  }, [isSupported]);

  const skipNextSection = useCallback(() => {
    const list = segmentsRef.current;
    if (!list.length) return;
    const currentSec = list[indexRef.current]?.sectionId;
    for (let i = indexRef.current + 1; i < list.length; i++) {
      if (list[i].sectionId !== currentSec) {
        speakAt(i);
        return;
      }
    }
    // If already in last section, jump to end/stop cleanly
    stop();
  }, [speakAt, stop]);

  const skipPrevSection = useCallback(() => {
    const list = segmentsRef.current;
    if (!list.length) return;
    const currentIdx = indexRef.current;
    const currentSec = list[currentIdx]?.sectionId;

    // Find start of current section
    let currentSecStart = currentIdx;
    while (currentSecStart > 0 && list[currentSecStart - 1].sectionId === currentSec) {
      currentSecStart--;
    }

    // If we're past the first segment of current section, go to start of current section
    if (currentIdx > currentSecStart) {
      speakAt(currentSecStart);
      return;
    }

    // Otherwise jump to start of previous section
    if (currentSecStart > 0) {
      const prevSec = list[currentSecStart - 1].sectionId;
      let prevSecStart = currentSecStart - 1;
      while (prevSecStart > 0 && list[prevSecStart - 1].sectionId === prevSec) {
        prevSecStart--;
      }
      speakAt(prevSecStart);
    } else {
      speakAt(0);
    }
  }, [speakAt]);

  const cycleRate = useCallback(() => {
    const rates = [1, 1.25, 1.5];
    const nextRate = rates[(rates.indexOf(rateRef.current) + 1) % rates.length];
    rateRef.current = nextRate;
    setRate(nextRate);
    if (statusRef.current === 'playing') {
      speakAt(indexRef.current, nextRate);
    }
  }, [speakAt]);

  useEffect(() => {
    return () => {
      if (isSupported) {
        cancelledByControlRef.current = true;
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported]);

  const activeSegment =
    status !== 'idle' && segments[currentIndex] ? segments[currentIndex] : null;

  return {
    status,
    currentIndex,
    totalSegments: segments.length,
    activeSegment,
    rate,
    isSupported,
    startFromScroll,
    pause,
    resume,
    stop,
    skipNextSection,
    skipPrevSection,
    cycleRate,
  };
}
