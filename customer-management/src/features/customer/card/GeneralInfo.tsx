import { useFormikContext } from 'formik';
import {
  CUSTOMER_TYPE_OPTIONS,
  STATUS_OPTIONS,
  type CustomerForm,
} from '../../../types/customer.types';
import styles from './CustomerCard.module.css';

function GeneralInfo() {
  const { values, errors, touched, handleChange, handleBlur } =
    useFormikContext<CustomerForm>();

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>General Info</h2>

      <div className={styles.field}>
        <label htmlFor="name" className={styles.label}>
          Name
        </label>
        <input
          id="name"
          name="name"
          className={`${styles.input} ${
            touched.name && errors.name ? styles.inputError : ''
          }`}
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.name && errors.name && (
          <span className={styles.fieldError}>{errors.name}</span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="taxNo" className={styles.label}>
          Tax No
        </label>
        <input
          id="taxNo"
          name="taxNo"
          className={`${styles.input} ${
            touched.taxNo && errors.taxNo ? styles.inputError : ''
          }`}
          value={values.taxNo}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.taxNo && errors.taxNo && (
          <span className={styles.fieldError}>{errors.taxNo}</span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="type" className={styles.label}>
          Type
        </label>
        <select
          id="type"
          name="type"
          className={styles.input}
          value={values.type}
          onChange={handleChange}
        >
          {CUSTOMER_TYPE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="status" className={styles.label}>
          Status
        </label>
        <select
          id="status"
          name="status"
          className={styles.input}
          value={values.status}
          onChange={handleChange}
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="city" className={styles.label}>
          City
        </label>
        <input
          id="city"
          name="city"
          className={styles.input}
          value={values.city}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      </div>
    </section>
  );
}

export default GeneralInfo;