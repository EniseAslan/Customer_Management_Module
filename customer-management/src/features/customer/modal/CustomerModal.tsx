import Modal from '../../../components/Modal';
import CustomerCard from '../card/CustomerCard';

interface CustomerModalProps {
  customerId?: number;
  onSaved: () => void;
  onClose: () => void;
}

function CustomerModal({ customerId, onSaved, onClose }: CustomerModalProps) {
  return (
    <Modal
      title={customerId === undefined ? 'New Customer' : `Customer #${customerId}`}
      onClose={onClose}
    >
      <CustomerCard
        isInModal
        customerId={customerId}
        onSaved={onSaved}
        onCancel={onClose}
      />
    </Modal>
  );
}

export default CustomerModal;