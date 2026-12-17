import { Form, FormikProvider, useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as Yup from 'yup';
import {
  createCustomer,
  getCustomer,
  updateCustomer,
} from '../../../api/customer.api';
import { useNotification } from '../../../components/useNotification';
import Tabs from '../../../components/Tabs';
import {
  CustomerType,
  Status,
  type Customer,
  type CustomerForm,
} from '../../../types/customer.types';
import {
  PHONE_ERROR,
  TAX_NO_ERROR,
  isValidPhone,
  isValidTaxNo,
} from '../../../utils/_project/customer';
import styles from './CustomerCard.module.css';
import CustomerDetails from '../card/CustomerDetails';
import GeneralInfo from './GeneralInfo';

type TabId = 'general' | 'details';

const emptyCustomer: CustomerForm = {
  name: '',
  taxNo: '',
  type: CustomerType.Customer,
  status: Status.Active,
  groupId: 0,
  groupName: '',
  city: '',
  email: '',
  phone: '',
  address: '',
};

const validationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required('Name is required')
    .max(100, 'Name must be at most 100 characters'),
  taxNo: Yup.string()
    .required('Tax No is required')
    .test('tax-no', TAX_NO_ERROR, (value) => isValidTaxNo(value ?? '')),
  email: Yup.string().email('Enter a valid email'),
  phone: Yup.string().test('phone', PHONE_ERROR, (value) =>
    isValidPhone(value ?? ''),
  ),
});
const toForm = (c: Customer): CustomerForm => ({
  name: c.name,
  taxNo: c.taxNo,
  type: c.type,
  status: c.status,
  groupId: c.groupId,
  groupName: c.groupName,
  city: c.city,
  email: c.email ?? '',
  phone: c.phone ?? '',
  address: c.address ?? '',
});

interface CustomerCardProps {
  isInModal?: boolean;
  customerId?: number;
  onSaved?: () => void;
  onCancel?: () => void;
}

function CustomerCard({
  isInModal = false,
  customerId,
  onSaved,
  onCancel,
}: CustomerCardProps) {
  const params = useParams();
  const navigate = useNavigate();
  const { notify } = useNotification();

  const id = isInModal ? customerId?.toString() : params.id;
  const isNew = id === undefined;
  const rootClass = isInModal ? styles.modalRoot : styles.pageRoot;

  const [loading, setLoading] = useState<boolean>(!isNew);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>('general');

  const handleSubmit = async (values: CustomerForm) => {
    try {
      if (isNew) {
        await createCustomer(values);
      } else {
        await updateCustomer(Number(id), values);
      }

      if (isInModal) {
        onSaved?.();
      } else {
        notify('Record saved');
        navigate('/customers');
      }
    } catch {
      notify('Save failed. Please try again.', 'error');
    }
  };

  const formik = useFormik<CustomerForm>({
    initialValues: emptyCustomer,
    validationSchema,
    onSubmit: handleSubmit,
  });

  const { setValues, errors, touched } = formik;

  useEffect(() => {
    if (id === undefined) return;

    const load = async () => {
      try {
        const customer = await getCustomer(Number(id));
        await setValues(toForm(customer));
      } catch (err) {
        setLoadError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, setValues]);

  const cancelControl = (label: string) =>
    isInModal ? (
      <button type="button" className={styles.secondary} onClick={onCancel}>
        {label}
      </button>
    ) : (
      <Link to="/customers" className={styles.secondary}>
        {label}
      </Link>
    );

  if (loading) return <p className={rootClass}>Loading…</p>;
  if (loadError) {
    return (
      <div className={rootClass}>
        <p className={styles.errorText}>Error: {loadError}</p>
        {cancelControl('Back to list here')}
      </div>
    );
  }
  const tabs = [
    {
      id: 'general' as const,
      label: 'General Info',
      hasError: Boolean(
        (touched.name && errors.name) || (touched.taxNo && errors.taxNo),
      ),
    },
    {
      id: 'details' as const,
      label: 'Customer Details',
      hasError: Boolean(
        (touched.email && errors.email) || (touched.phone && errors.phone),
      ),
    },
  ];

  return (
    <div className={rootClass}>
      {!isInModal && (
        <h1 className={styles.title}>
          {isNew ? 'New Customer' : `Customer #${id}`}
        </h1>
      )}

      <FormikProvider value={formik}>
        <Form className={styles.form}>
          <Tabs tabs={tabs} activeId={activeTab} onChange={setActiveTab} />

          {activeTab === 'general' ? <GeneralInfo /> : <CustomerDetails />}

          <div className={styles.actions}>
            {cancelControl('Cancel')}
            <button
              type="submit"
              className={styles.primary}
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? 'Saving…' : 'Save'}
            </button>
          </div>
        </Form>
      </FormikProvider>
    </div>
  );
}

export default CustomerCard;