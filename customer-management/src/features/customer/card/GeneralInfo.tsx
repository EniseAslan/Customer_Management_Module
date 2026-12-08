import { useFormikContext } from 'formik';
import { useState } from 'react';
import {
  CUSTOMER_TYPE_OPTIONS,
  STATUS_OPTIONS,
  type CustomerForm,
  type Group,
} from '../../../types/customer.types';
import {
  TAX_NO_MAX_LENGTH,
  normalizeTaxNo,
} from '../../../utils/_project/customer';
import styles from './CustomerCard.module.css';
import GroupModal from '../modal/GroupModal';

function GeneralInfo() {
  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    setValues,
    setFieldValue,
  } = useFormikContext<CustomerForm>();

  const [groupModalOpen, setGroupModalOpen] = useState<boolean>(false);

  const handleSelectGroup = (group: Group) => {
    setValues({ ...values, groupId: group.id, groupName: group.name });
    setGroupModalOpen(false);
  };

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
          inputMode="numeric"
          maxLength={TAX_NO_MAX_LENGTH}
          className={`${styles.input} ${
            touched.taxNo && errors.taxNo ? styles.inputError : ''
          }`}
          value={values.taxNo}
          onChange={(e) =>
            setFieldValue('taxNo', normalizeTaxNo(e.target.value))
          }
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
        <label htmlFor="groupName" className={styles.label}>
          Group
        </label>
        <div className={styles.groupRow}>
          <input
            id="groupName"
            className={styles.input}
            value={values.groupName}
            placeholder="No group selected"
            readOnly
          />
          <button
            type="button"
            className={styles.secondary}
            onClick={() => setGroupModalOpen(true)}
          >
            Select
          </button>
        </div>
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

      {groupModalOpen && (
        <GroupModal
          selectedId={values.groupId}
          onSelect={handleSelectGroup}
          onClose={() => setGroupModalOpen(false)}
        />
      )}
    </section>
  );
}

export default GeneralInfo;