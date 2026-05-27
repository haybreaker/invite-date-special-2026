import { useState } from 'react';

export default function BookingPage() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time) {
      alert("Please select both date and time!");
      return;
    }
    
    setStatus('sending');
    try {
      await fetch('https://ntfy.sh/date_invite_8d2d5704', {
        method: 'POST',
        body: `They said YES! Date booked for ${date} at ${time}! 🎉`,
        headers: {
          'Title': 'Date Booked!',
          'Tags': 'heart,tada'
        }
      });
      setStatus('sent');
    } catch (err) {
      alert("Failed to send, but it's a date anyway!");
      setStatus('idle');
    }
  };

  return (
    <div className="card fade-in">
      <h1>Let's Book It! 🗓️</h1>
      
      {status === 'sent' ? (
        <div>
          <h2>Sent! Can't wait! ❤️</h2>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="form-group">
            <label htmlFor="date">Pick a Date:</label>
            <input 
              type="date" 
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="time">Pick a Time:</label>
            <input 
              type="time" 
              id="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }} disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Submit'}
          </button>
        </form>
      )}
    </div>
  );
}
