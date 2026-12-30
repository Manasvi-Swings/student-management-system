import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Moon, Search, Settings, Sun, UserPlus, Users } from 'lucide-react';
import api from '../api/axios';
import { useTheme } from '../context/ThemeContext';
import Avatar from './Avatar';
import CourseChip from './CourseChip';

// quick search box (Ctrl + K): find a student or run a common action from any page
function CommandPalette({ onClose }) {
  const navigate = useNavigate();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // focus the search box, and give focus back to the old element on close
  useEffect(() => {
    const lastFocused = document.activeElement;
    inputRef.current.focus();
    return () => lastFocused?.focus();
  }, []);

  // search students while typing (waits 250ms after the last key)
  useEffect(() => {
    const text = query.trim();
    if (!text) {
      setStudents([]);
      setLoading(false);
      return;
    }

    let ignore = false;
    setLoading(true);
    const timer = setTimeout(() => {
      api.get('/students', { params: { search: text, limit: 6 } })
        .then(res => {
          if (!ignore) setStudents(res.data.students);
        })
        .catch(() => {
          if (!ignore) setStudents([]);
        })
        .finally(() => {
          if (!ignore) setLoading(false);
        });
    }, 250);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [query]);

  const dark = resolvedTheme === 'dark';
  const actions = [
    { label: 'Go to dashboard', icon: <LayoutDashboard size={17} />, run: () => navigate('/dashboard') },
    { label: 'View all students', icon: <Users size={17} />, run: () => navigate('/students') },
    { label: 'Add a new student', icon: <UserPlus size={17} />, run: () => navigate('/students/add') },
    { label: 'Open settings', icon: <Settings size={17} />, run: () => navigate('/settings') },
    {
      label: dark ? 'Switch to light mode' : 'Switch to dark mode',
      icon: dark ? <Sun size={17} /> : <Moon size={17} />,
      run: toggleTheme
    }
  ];
  const text = query.trim().toLowerCase();
  const matchedActions = actions.filter(a => a.label.toLowerCase().includes(text));

  // one list for the arrow keys: students first, then actions
  const items = [
    ...students.map(s => ({ run: () => navigate(`/students/${s._id}`) })),
    ...matchedActions
  ];

  // go back to the first item when the results change
  useEffect(() => {
    setActive(0);
  }, [query, students]);

  // keep the selected item visible when moving with the arrow keys
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const choose = index => {
    const item = items[index];
    if (!item) return;
    onClose();
    item.run();
  };

  const handleKeyDown = e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive(a => Math.min(a + 1, items.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(a => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'Tab') {
      // keep focus inside the search box while it is open
      e.preventDefault();
    }
  };

  const optionProps = index => ({
    id: `palette-item-${index}`,
    'data-index': index,
    role: 'option',
    'aria-selected': index === active,
    className: index === active ? 'palette-item active' : 'palette-item',
    onMouseMove: () => setActive(index),
    onClick: () => choose(index)
  });

  return (
    <div
      className="palette-backdrop"
      onMouseDown={e => {
        // preventDefault stops the browser from moving focus to the page
        e.preventDefault();
        onClose();
      }}
    >
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search students and actions"
        onMouseDown={e => e.stopPropagation()}
      >
        <div className="palette-search">
          <Search size={19} />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={items.length ? `palette-item-${active}` : undefined}
            placeholder="Search students or type a command"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <kbd>Esc</kbd>
        </div>

        <ul id="palette-list" className="palette-list" role="listbox" ref={listRef}>
          {loading && students.length === 0 && (
            <li className="palette-note" role="presentation">Searching students...</li>
          )}
          {students.length > 0 && <li className="palette-group" role="presentation">Students</li>}
          {students.map((s, i) => (
            <li key={s._id} {...optionProps(i)}>
              <Avatar name={s.name} course={s.course} size={32} />
              <span className="palette-text">
                <strong>{s.name}</strong>
                <small>{s.rollNo}, Sem {s.semester}, {s.city}</small>
              </span>
              <CourseChip course={s.course} />
            </li>
          ))}

          {matchedActions.length > 0 && <li className="palette-group" role="presentation">Actions</li>}
          {matchedActions.map((a, i) => (
            <li key={a.label} {...optionProps(students.length + i)}>
              <span className="palette-icon">{a.icon}</span>
              <span className="palette-text">
                <strong>{a.label}</strong>
              </span>
            </li>
          ))}

          {text && !loading && items.length === 0 && (
            <li className="palette-empty" role="presentation">No students or actions match "{query}"</li>
          )}
        </ul>

        <div className="palette-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
          <span><kbd>Enter</kbd> open</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
