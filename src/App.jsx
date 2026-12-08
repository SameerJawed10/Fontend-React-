import React from 'react';
import Navbar from './components/Navbar';
import { Summary } from 'lucide-react';
import SummaryCards from './components/SummaryCards';
import users from './data/users.js';
import Table from './components/TableForm.jsx';
const App = () => {
  return (
    <div className="App">
      <Navbar />
      <SummaryCards />
 <Table />
    </div>
  );
}
export default App;