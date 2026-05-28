'use client';

import { useEffect, useState } from 'react';

const ACCENT_OPTIONS_LIGHT = ['#3b82f6', '#cd237f', '#0ae448', '#ff8709', '#9d95ff'];
const ACCENT_OPTIONS_DARK = ['#60a5fa', '#f472b6', '#34d399', '#fb923c', '#a78bfa'];
const EVENT = 'sb-theme-change';

type ThemeState = { theme: 'light' | 'dark'; accent: string };

function readStored(): ThemeState {
  if (typeof window === 'undefined') return { theme: 'light', accent: '#3b82f6' };
  const theme = (localStorage.getItem('sb-theme') as 'light' | 'dark' | null) || 'light';
  const accent = localStorage.getItem('sb-accent') || (theme === 'dark' ? '#60a5fa' : '#3b82f6');
  return { theme, accent };
}

export function useTheme() {
  const [state, setState] = useState<ThemeState>({ theme: 'light', accent: '#3b82f6' });

  // hydrate from localStorage on mount (client-only)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(readStored());
  }, []);

  // listen for cross-component updates
  useEffect(() => {
    const onChange = (e: Event) => {
      const next = (e as CustomEvent<ThemeState>).detail;
      if (next) setState(next);
    };
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);

  // apply to <html> + persist
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    root.style.setProperty('--accent', state.accent);
    localStorage.setItem('sb-theme', state.theme);
    localStorage.setItem('sb-accent', state.accent);
  }, [state]);

  const toggleTheme = () => {
    const next: 'light' | 'dark' = state.theme === 'light' ? 'dark' : 'light';
    const fromList = state.theme === 'light' ? ACCENT_OPTIONS_LIGHT : ACCENT_OPTIONS_DARK;
    const toList = next === 'dark' ? ACCENT_OPTIONS_DARK : ACCENT_OPTIONS_LIGHT;
    const idx = fromList.indexOf(state.accent);
    const nextAccent = idx >= 0 ? toList[idx] : toList[0];
    const nextState = { theme: next, accent: nextAccent };
    setState(nextState);
    window.dispatchEvent(new CustomEvent<ThemeState>(EVENT, { detail: nextState }));
  };

  return { theme: state.theme, toggleTheme };
}
