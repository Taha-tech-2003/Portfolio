"use client";

import { useEffect, useState } from "react";

export function useTypewriter(words: string[], speed = 58, pause = 1200) {
  const [wordIndex, setWordIndex] = useState(0);
  const [letterIndex, setLetterIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex] ?? "";
    const doneTyping = letterIndex === currentWord.length;
    const doneDeleting = letterIndex === 0;

    const timeout = window.setTimeout(
      () => {
        if (!deleting && doneTyping) {
          setDeleting(true);
          return;
        }

        if (deleting && doneDeleting) {
          setDeleting(false);
          setWordIndex((index) => (index + 1) % words.length);
          return;
        }

        setLetterIndex((index) => index + (deleting ? -1 : 1));
      },
      !deleting && doneTyping ? pause : deleting ? speed / 1.7 : speed
    );

    return () => window.clearTimeout(timeout);
  }, [deleting, letterIndex, pause, speed, wordIndex, words]);

  return words[wordIndex]?.slice(0, letterIndex) ?? "";
}
