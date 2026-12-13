import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import Notification from './Notification';
import { NotificationContext, type NotifyType } from './NotificationContext';
import styles from './NotificationProvider.module.css';

interface NotificationState {
  message: string;
  type: NotifyType;
}

function NotificationProvider({ children }: { children: ReactNode }) {
  const [notification, setNotification] = useState<NotificationState | null>(
    null,
  );

  const notify = useCallback(
    (message: string, type: NotifyType = 'success') => {
      setNotification({ message, type });
    },
    [],
  );

  const clear = useCallback(() => setNotification(null), []);

  useEffect(() => {
    if (!notification) return undefined;
    const timer = setTimeout(clear, 3000);
    return () => clearTimeout(timer);
  }, [notification, clear]);

  const value = useMemo(() => ({ notify, clear }), [notify, clear]);

  return (
    <NotificationContext.Provider value={value}>
      {notification && (
        <div className={styles.toast}>
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={clear}
          />
        </div>
      )}
      {children}
    </NotificationContext.Provider>
  );
}

export default NotificationProvider;