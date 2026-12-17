import { useFormikContext } from 'formik';
import type { CustomerForm } from '../../../types/customer.types';
import styles from './CustomerCard.module.css';

function CustomerDetails() {
  const { values, errors, touched, handleChange, handleBlur } =
    useFormikContext<CustomerForm>();

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Customer Details</h2>

      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className={`${styles.input} ${
            touched.email && errors.email ? styles.inputError : ''
          }`}
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.email && errors.email && (
          <span className={styles.fieldError}>{errors.email}</span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="phone" className={styles.label}>
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className={`${styles.input} ${
            touched.phone && errors.phone ? styles.inputError : ''
          }`}
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.phone && errors.phone && (
          <span className={styles.fieldError}>{errors.phone}</span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="address" className={styles.label}>
          Address changed
        </label>
        <textarea
          id="address"
          name="address"
          className={`${styles.input} ${styles.textarea}`}
          value={values.address}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      </div>
    </section>
  );
}

export default CustomerDetails;