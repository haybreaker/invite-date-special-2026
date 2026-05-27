import { useState } from 'react';
import InvitePage from './components/InvitePage';
import SuccessPage from './components/SuccessPage';
import BookingPage from './components/BookingPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'invite' | 'success' | 'booking'>('invite');

  return (
    <>
      {currentPage === 'invite' && <InvitePage onYes={() => setCurrentPage('success')} />}
      {currentPage === 'success' && <SuccessPage onBook={() => setCurrentPage('booking')} />}
      {currentPage === 'booking' && <BookingPage />}
    </>
  );
}

export default App;
