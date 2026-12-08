import { useEffect, useState } from 'react';
import { createGroup, getGroups } from '../../../api/customer.api';
import Notification from '../../../components/Notification';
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

  const [adding, setAdding] = useState<boolean>(false);
  const [newName, setNewName] = useState<string>('');
  const [addError, setAddError] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean>(false);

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
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onClose]);

  const handleAdd = async () => {
    const name = newName.trim();
    if (!name) {
      setAddError('Group name is required');
      return;
    }

    setSaving(true);
    setAddError(null);
    try {
      const created = await createGroup({ name });
      setGroups((prev) => [...prev, created]);
      setNewName('');
      setAdding(false);
    } catch {
      setAddError('Could not add the group. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const showEmpty = !loading && !error && groups.length === 0;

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

          {showEmpty && !adding && (
            <Notification
              type="info"
              message="No groups yet."
              linkText="Add a group — click here"
              onLinkClick={() => setAdding(true)}
            />
          )}

          {showEmpty && adding && (
            <div>
              <div className={styles.addRow}>
                <input
                  className={styles.addInput}
                  placeholder="Group name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => {

                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAdd();
                    }
                  }}
                  autoFocus
                />
                <button
                  type="button"
                  className={styles.addButton}
                  onClick={handleAdd}
                  disabled={saving}
                >
                  {saving ? 'Adding…' : 'Add'}
                </button>
              </div>
              {addError && <p className={styles.error}>{addError}</p>}
            </div>
          )}

          {!loading && !error && groups.length > 0 && (
            <ul className={styles.list}>
              {groups.map((g) => (
                <li key={g.id}>
                  <button
                    type="button"
                    className={`${styles.item} ${g.id === selectedId ? styles.itemActive : ''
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