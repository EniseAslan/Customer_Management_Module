import { useParams } from 'react-router-dom';

function CustomerCard() {
  const { id } = useParams();
  const isNew = id === undefined;

  return (
    <div>
      <h1>{isNew ? 'New Customer' : `Customer #${id}`}</h1>
    </div>
  );
}

export default CustomerCard;