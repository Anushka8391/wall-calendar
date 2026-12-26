import { useState, useEffect } from 'react';
import { Note } from '../types';
import { loadNotes, STORAGE_KEY } from '../utils/noteStorage';

function generateId(): string {
  return `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function useNotes() {
  // Start empty so the server-rendered HTML matches the first client render;
  // localStorage is read after mount, and nothing is written until then.
  const [notes, setNotes] = useState<Note[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNotes(loadNotes(window.localStorage));
    } catch {
      console.warn('Error loading notes');
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      console.warn('Error saving notes');
    }
  }, [notes, loaded]);

  function addNote(text: string, date: string | null) {
    if (!text.trim()) return;

    const newNote: Note = {
      id: generateId(),
      text: text.trim(),
      date,
      createdAt: new Date().toISOString(),
    };

    setNotes((prev) => [newNote, ...prev]);
  }

  function deleteNote(id: string) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  function getNotesForDate(dateKey: string) {
    return notes.filter((n) => n.date === dateKey);
  }

  function getMonthlyNotes() {
    return notes.filter((n) => n.date === null);
  }

  function getNoteDates() {
    return notes
      .filter((n) => n.date !== null)
      .map((n) => n.date as string);
  }

  return {
    notes,
    addNote,
    deleteNote,
    getNotesForDate,
    getMonthlyNotes,
    getNoteDates,
  };
}