import { useEffect, useState } from 'react';
import { getGroups } from '../../../api/customer.api';
import type { Group } from '../../../types/customer.types';
import styles from './GroupModal.module.css';

interface GroupModalProps {
  selectedId: number;
  onSelect: (group: Group) => void;
  onClose: () => void;
}

function GroupModal({ selectedId, onSelect, onClose }: GroupModalProps) {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getGroups();
        setGroups(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="group-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className={styles.header}>
          <h2 id="group-modal-title" className={styles.title}>
            Select Group
          </h2>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </header>

        <div className={styles.body}>
          {loading && <p>Loading…</p>}
          {error && <p className={styles.error}>Error: {error}</p>}
          {!loading && !error && groups.length === 0 && (
            <p>No groups found.</p>
          )}
          {!loading && !error && (
            <ul className={styles.list}>
              {groups.map((g) => (
                <li key={g.id}>
                  <button
                    type="button"
                    className={`${styles.item} ${
                      g.id === selectedId ? styles.itemActive : ''
                    }`}
                    onClick={() => onSelect(g)}
                  >
                    {g.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default GroupModal;