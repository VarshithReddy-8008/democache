import { useState } from 'react';
//import './SmsSender.css';

export default function SmsSender() {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState('');
  const [error, setError] = useState('');

  const handleSendSms = async (e) => {
    e.preventDefault();
    setError('');
    setResponse('');

    // Validation
    if (!phone.trim()) {
      setError('Please enter a phone number');
      return;
    }
    if (!message.trim()) {
      setError('Please enter a message');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `/sms/send?phone=${encodeURIComponent(phone)}&message=${encodeURIComponent(message)}`
      );
      
      const result = await response.text();
      
      if (response.ok) {
        setResponse(result);
        setPhone('');
        setMessage('');
      } else {
        setError(result || 'Failed to send SMS');
      }
    } catch (err) {
      setError('Error sending SMS: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sms-container">
      <div className="sms-card">
        <h2>Send SMS</h2>
        
        <form onSubmit={handleSendSms}>
          <div className="form-group">
            <label htmlFor="phone">Phone Number:</label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number (e.g., +1234567890)"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message:</label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your message"
              rows="4"
              disabled={loading}
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send SMS'}
          </button>
        </form>

        {error && (
          <div className="error-message">
            ❌ {error}
          </div>
        )}

        {response && (
          <div className="success-message">
            ✅ {response}
          </div>
        )}
      </div>
    </div>
  );
}
