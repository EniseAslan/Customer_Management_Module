import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCustomers } from '../../../api/customer.api';
import {
  CustomerTypeLabels,
  Status,
  StatusLabels,
  type Customer,
} from '../../../types/customer.types';
import styles from './CustomerList.module.css';

function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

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

  if (loading) return <p className={styles.page}>Loading…</p>;
  if (error) return <p className={`${styles.page} ${styles.error}`}>Error: {error}</p>;

return (
  <div className={styles.page}>
    <header className={styles.header}>
      <h1 className={styles.title}>Customers</h1>
      <Link to="/customers/new" className={styles.newButton}>
        + New Customer
      </Link>
    </header>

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
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.taxNo}</td>
              <td>{CustomerTypeLabels[c.type]}</td>
              <td>
                <span
                  className={`${styles.badge} ${
                    c.status === Status.Active ? styles.badgeActive : styles.badgeInactive
                  }`}
                >
                  {StatusLabels[c.status]}
                </span>
              </td>
              <td>{c.groupName}</td>
              <td>{c.city}</td>
              <td>
                <Link to={`/customers/${c.id}`} className={styles.link}>
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
}

export default CustomerList;