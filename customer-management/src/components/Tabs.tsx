import styles from './Tabs.module.css';

interface TabItem<T extends string> {
  id: T;
  label: string;
  hasError?: boolean;
}

interface TabsProps<T extends string> {
  tabs: TabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
}

function Tabs<T extends string>({ tabs, activeId, onChange }: TabsProps<T>) {
  return (
    <div className={styles.tabs} role="tablist">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={t.id === activeId}
          className={`${styles.tab} ${
            t.id === activeId ? styles.tabActive : ''
          }`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
          {t.hasError && (
            <span className={styles.errorDot} title="This tab has errors" />
          )}
        </button>
      ))}
    </div>
  );
}

export default Tabs;