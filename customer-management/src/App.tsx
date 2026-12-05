import { Navigate, Route, Routes } from 'react-router-dom';
import CustomerCard from './features/customer/card/CustomerCard';
import CustomerList from './features/customer/list/CustomerList';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/customers" replace />} />
      <Route path="/customers" element={<CustomerList />} />
      <Route path="/customers/new" element={<CustomerCard />} />
      <Route path="/customers/:id" element={<CustomerCard />} />
    </Routes>
  );
}

export default App;