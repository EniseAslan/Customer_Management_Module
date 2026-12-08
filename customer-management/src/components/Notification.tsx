import styles from './Notification.module.css';

interface NotificationProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  linkText?: string;
  onLinkClick?: () => void;
  onClose?: () => void;
}

function Notification({
  message,
  type = 'success',
  linkText,
  onLinkClick,
  onClose,
}: NotificationProps) {
  return (
    <div
      className={`${styles.notification} ${styles[type]}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      <span>
        {message}
        {linkText && onLinkClick && (
          <>
            {' '}
            <button type="button" className={styles.link} onClick={onLinkClick}>
              {linkText}
            </button>
          </>
        )}
      </span>
      {onClose && (
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default Notification;