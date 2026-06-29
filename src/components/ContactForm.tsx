
import React, { useState } from 'react';
import { sendSupportRequest } from '../services/support.service';


interface ContactFormProps {
  onClose: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ onClose }) => {

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);


  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await sendSupportRequest({
        first_name: firstName,
        last_name: lastName,
        email,
        phone_number: phone,
        message,
      });
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-2 sm:p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-primary text-xl font-bold"
          aria-label="Close"
        >
          ×
        </button>
        <h2 className="text-2xl font-bold mb-2 text-primary text-center">Contact Support</h2>
        <p className="text-gray-500 mb-6 text-center">We usually respond within 24 hours.</p>
        {submitted ? (
          <div className="text-center text-green-600 font-semibold py-8">
            Thank you for contacting us!<br />We will get back to you soon.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="text-center text-red-600 font-semibold py-2">{error}</div>
            )}
            <div className="flex gap-3">
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">First Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-border bg-white dark:bg-card focus:ring-2 focus:ring-primary outline-none"
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  required
                  placeholder="First Name"
                />
              </div>
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Last Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-border bg-white dark:bg-card focus:ring-2 focus:ring-primary outline-none"
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  required
                  placeholder="Last Name"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Phone Number</label>
              <input
                type="tel"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-border bg-white dark:bg-card focus:ring-2 focus:ring-primary outline-none"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                required
                placeholder="Your Phone Number"
                pattern="[0-9]{10,15}"
                maxLength={15}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Email</label>
              <input
                type="email"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-border bg-white dark:bg-card focus:ring-2 focus:ring-primary outline-none"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Message</label>
              <textarea
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-border bg-white dark:bg-card focus:ring-2 focus:ring-primary outline-none min-h-[100px]"
                value={message}
                onChange={e => setMessage(e.target.value)}
                required
                placeholder="How can we help you?"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition disabled:opacity-60"
              disabled={submitting}
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactForm;
