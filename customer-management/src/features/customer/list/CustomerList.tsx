import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCustomers } from '../../../api/customer.api';
import type { Customer } from '../../../types/customer.types';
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
  if (error) return <p className={styles.page}>Error: {error}</p>;

  return (
    <div className={styles.page}>
      <h1>Customers</h1>
      <Link to="/customers/new">+ New Customer</Link>

      <ul>
        {customers.map((c) => (
          <li key={c.id}>
            <Link to={`/customers/${c.id}`}>{c.name}</Link> — {c.taxNo}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CustomerList;