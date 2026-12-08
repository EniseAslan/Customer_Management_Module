import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { deleteCustomer, getCustomers } from '../../../api/customer.api';
import Notification from '../../../components/Notification';
import {
  CUSTOMER_TYPE_OPTIONS,
  CustomerTypeLabels,
  STATUS_OPTIONS,
  Status,
  StatusLabels,
  type Customer,
  type CustomerType,
} from '../../../types/customer.types';
import { formatTaxNo } from '../../../utils/_project/customer';
import CustomerModal from '../modal/CustomerModal';
import styles from './CustomerList.module.css';

type TypeFilter = CustomerType | 'ALL';
type StatusFilter = Status | 'ALL';

interface NotificationState {
  message: string;
  type: 'success' | 'error';
}

function CustomerList() {
  const location = useLocation();
  const navigate = useNavigate();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');

  const [modalOpen, setModalOpen] = useState<boolean>(false);


  const [notification, setNotification] = useState<NotificationState | null>(
    () => {
      const state = location.state as { message?: string } | null;
      return state?.message
        ? { message: state.message, type: 'success' }
        : null;
    },
  );

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getCustomers();
        setCustomers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    if (location.state) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);


  useEffect(() => {
    if (!notification) return undefined;
    const timer = setTimeout(() => setNotification(null), 3000);
    return () => clearTimeout(timer);
  }, [notification]);

  if (loading) return <p className={styles.page}>Loading…</p>;
  if (error) {
    return <p className={`${styles.page} ${styles.error}`}>Error: {error}</p>;
  }

  const q = search.toLowerCase();

  const filtered = customers.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(q);
    const matchesType = typeFilter === 'ALL' || c.type === typeFilter;
    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const showNotification = (
    message: string,
    type: 'success' | 'error' = 'success',
  ) => {
    setNotification({ message, type });
  };

  const handleDelete = async (id: number) => {
    const ok = window.confirm('Are you sure you want to delete this record?');
    if (!ok) return;

    try {
      await deleteCustomer(id);
      setCustomers((prev) => prev.filter((c) => c.id !== id));
      showNotification('Record deleted');
    } catch {
      showNotification('Delete failed. Please try again.', 'error');
    }
  };

  const handleSaved = async () => {
    setModalOpen(false);
    try {
      setCustomers(await getCustomers());
      showNotification('Record saved');
    } catch {
      showNotification('Could not refresh the list.', 'error');
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Customers</h1>
        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.quickButton}
            onClick={() => setModalOpen(true)}
          >
            Quick add
          </button>
          <Link to="/customers/new" className={styles.newButton}>
            + New Customer
          </Link>
        </div>
      </header>

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      <div className={styles.toolbar}>
        <input
          type="text"
          className={styles.search}
          placeholder="Search by name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className={styles.select}
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
        >
          <option value="ALL">All types</option>
          {CUSTOMER_TYPE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        <select
          className={styles.select}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
        >
          <option value="ALL">All statuses</option>
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Tax No</th>
              <th>Type</th>
              <th>Status</th>
              <th>Group</th>
              <th>City</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7}>
                  {customers.length === 0 ? (
                    <>
                      No customers yet.{' '}
                      <Link to="/customers/new" className={styles.link}>
                        Create the first one
                      </Link>
                    </>
                  ) : (
                    'No customers match your search.'
                  )}
                </td>
              </tr>
            )}
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{formatTaxNo(c.taxNo)}</td>
                <td>{CustomerTypeLabels[c.type]}</td>
                <td>
                  <span
                    className={`${styles.badge} ${
                      c.status === Status.Active
                        ? styles.badgeActive
                        : styles.badgeInactive
                    }`}
                  >
                    {StatusLabels[c.status]}
                  </span>
                </td>
                <td>{c.groupName}</td>
                <td>{c.city}</td>
                <td>
                  <div className={styles.actions}>
                    <Link to={`/customers/${c.id}`} className={styles.link}>
                      Edit
                    </Link>
                    <button
                      type="button"
                      className={`${styles.link} ${styles.danger}`}
                      onClick={() => handleDelete(c.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <CustomerModal
          onSaved={handleSaved}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}

export default CustomerList;