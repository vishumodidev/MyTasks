import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Inbox from './pages/Inbox';
import Today from './pages/Today';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/inbox" replace />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/today" element={<Today />} />
      </Routes>
    </Router>
  )
}

export default App
