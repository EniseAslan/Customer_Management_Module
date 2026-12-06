import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCustomers } from '../../../api/customer.api';
import {
  CUSTOMER_TYPE_OPTIONS,
  CustomerTypeLabels,
  STATUS_OPTIONS,
  Status,
  StatusLabels,
  type Customer,
  type CustomerType,
} from '../../../types/customer.types';
import styles from './CustomerList.module.css';

type TypeFilter = CustomerType | 'ALL';
type StatusFilter = Status | 'ALL';

function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');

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

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Customers</h1>
        <Link to="/customers/new" className={styles.newButton}>
          + New Customer
        </Link>
      </header>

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
                <td colSpan={7}>No customers match your search.</td>
              </tr>
            )}
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.taxNo}</td>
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