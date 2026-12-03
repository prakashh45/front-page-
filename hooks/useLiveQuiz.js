"use client";

import { useEffect, useMemo, useState } from "react";
import { hero } from "@/lib/content";

/**
 * Drives the hero's live quiz card: a looping countdown, a per-second progress bar,
 * climbing leaderboard scores and a periodic "badge earned" toast.
 */
export function useLiveQuiz(paused = false) {
  const total = hero.quiz.timerStart;
  const [seconds, setSeconds] = useState(total);
  const [scores, setScores] = useState(hero.quiz.leaderboard);
  const [showToast, setShowToast] = useState(false);
  const [selected, setSelected] = useState(hero.quiz.defaultSelected);

  // Countdown 0:18 -> 0:00, then loop.
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setSeconds((s) => (s <= 0 ? total : s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, total]);

  // Scores climb on an interval; varied increments let the order shuffle now and then.
  useEffect(() => {
    if (paused) return;
    let step = 0;
    const id = window.setInterval(() => {
      step += 1;
      setScores((rows) =>
        rows.map((r, i) => {
          const bump = ((step * (i + 3) * 7) % 23) + 4;
          return { ...r, score: r.score >= 990 ? hero.quiz.leaderboard[i].score : r.score + bump };
        }),
      );
    }, 2200);
    return () => window.clearInterval(id);
  }, [paused]);

  // Badge toast appears for 3.5s every 9s.
  useEffect(() => {
    if (paused) return;
    let hide = 0;
    const show = () => {
      setShowToast(true);
      hide = window.setTimeout(() => setShowToast(false), 3500);
    };
    const first = window.setTimeout(show, 2600);
    const id = window.setInterval(show, 9000);
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(hide);
      window.clearInterval(id);
    };
  }, [paused]);

  const leaderboard = useMemo(() => [...scores].sort((a, b) => b.score - a.score), [scores]);
  const maxScore = leaderboard[0]?.score ?? 1;
  const progress = (total - seconds) / total;
  const timeLabel = `0:${String(seconds).padStart(2, "0")}`;

  return { seconds, timeLabel, progress, leaderboard, maxScore, showToast, selected, setSelected };
}
