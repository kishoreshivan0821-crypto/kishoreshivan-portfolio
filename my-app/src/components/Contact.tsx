import { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import { submitContact } from '../services/api';

export const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const response = await submitContact(form);
      setStatus(response.message);
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      setStatus('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-block">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2>Let’s build something meaningful</h2>
      </div>
      <form className="glass-card contact-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
        </div>
        <textarea name="message" placeholder="Message" rows={5} value={form.message} onChange={handleChange} required />
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Sending...' : <><FaPaperPlane /> Send Message</>}
        </button>
        {status ? <p className="status-text">{status}</p> : null}
      </form>
    </section>
  );
};
