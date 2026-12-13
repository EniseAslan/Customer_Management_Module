import {
  CUSTOMER_TYPE_OPTIONS,
  STATUS_OPTIONS,
  Status,
  type Customer,
} from '../../../types/customer.types';
import { countBy } from '../../../utils/_project/customer';
import styles from './CustomerReport.module.css';

interface ReportRow {
  label: string;
  count: number;
}

interface ReportSectionProps {
  title: string;
  rows: ReportRow[];
  total: number;
}

const toPercent = (count: number, total: number): number =>
  total === 0 ? 0 : Math.round((count / total) * 100);

function ReportSection({ title, rows, total }: ReportSectionProps) {
  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      <ul className={styles.rows}>
        {rows.map((r) => (
          <li key={r.label} className={styles.row}>
            <span>{r.label}</span>
            <span className={styles.count}>
              {r.count} ({toPercent(r.count, total)}%)
            </span>
            <progress
              className={styles.bar}
              value={r.count}
              max={total}
              aria-label={`${r.label}: ${r.count} of ${total}`}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

interface CustomerReportProps {
  customers: Customer[];
}

function CustomerReport({ customers }: CustomerReportProps) {
  const total = customers.length;

  if (total === 0) {
    return <p className={styles.empty}>No data to report yet.</p>;
  }

  const byType = countBy(customers, (c) => c.type);
  const byStatus = countBy(customers, (c) => c.status);
  const byGroup = countBy(customers, (c) => c.groupName || 'No group');

  const typeRows: ReportRow[] = CUSTOMER_TYPE_OPTIONS.map((o) => ({
    label: o.label,
    count: byType[o.value] ?? 0,
  }));

  const statusRows: ReportRow[] = STATUS_OPTIONS.map((o) => ({
    label: o.label,
    count: byStatus[o.value] ?? 0,
  }));

  const groupRows: ReportRow[] = Object.entries(byGroup)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <div>
      <div className={styles.cards}>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Total customers</span>
          <span className={styles.cardValue}>{total}</span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Active</span>
          <span className={styles.cardValue}>
            {byStatus[Status.Active] ?? 0}
          </span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Inactive</span>
          <span className={styles.cardValue}>
            {byStatus[Status.Inactive] ?? 0}
          </span>
        </div>
      </div>

      <div className={styles.sections}>
        <ReportSection title="By type" rows={typeRows} total={total} />
        <ReportSection title="By status" rows={statusRows} total={total} />
        <ReportSection title="By group" rows={groupRows} total={total} />
      </div>
    </div>
  );
}

export default CustomerReport;