
import React, { useRef, useState } from 'react';
import '../assets/styles/Contact.scss';
import emailjs from 'emailjs-com';

const SERVICE_ID = 'service_gptc8ls';
const TEMPLATE_ID = 'template_scghe8b';
const USER_ID = '8pX_ofbAeNqNbO2d9';


function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    message: false
  });
  const [status, setStatus] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: false });
  };

  const validate = () => {
    const newErrors = {
      name: formData.name.trim() === '',
      email: formData.email.trim() === '',
      message: formData.message.trim() === ''
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('Sending...');
    emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      formData,
      USER_ID
    ).then(
      (response) => {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      },
      (error) => {
        setStatus('Failed to send message. Please try again later.');
      },
    );
  };

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Contact Me</h1>
          <p>Let's connect! Fill out the form below and I'll get back to you soon.</p>
          <form ref={formRef} className="contact-form" onSubmit={sendEmail} autoComplete="off">
            <div className="form-flex">
              <div className="MuiFormControl-root">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'error' : ''}
                  placeholder="Your Name"
                  autoComplete="off"
                  style={{width: '100%', padding: '10px', fontSize: '1rem'}}
                />
                {errors.name && <span className="error-text">Please enter your name</span>}
              </div>
              <div className="MuiFormControl-root">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  placeholder="Your Email"
                  autoComplete="off"
                  style={{width: '100%', padding: '10px', fontSize: '1rem'}}
                />
                {errors.email && <span className="error-text">Please enter your email</span>}
              </div>
            </div>
            <div className="MuiFormControl-root body-form">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={errors.message ? 'error' : ''}
                placeholder="Type your message here..."
                rows={6}
                style={{width: '100%', padding: '10px', fontSize: '1rem'}}
              />
              {errors.message && <span className="error-text">Please enter your message</span>}
            </div>
            <button type="submit" style={{marginTop: '10px', padding: '10px 30px', background: '#5000ca', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '1rem', cursor: 'pointer'}}>Send</button>
            {status && (
              <div className={`form-status ${status.toLowerCase().includes('success') ? 'success' : status.toLowerCase().includes('failed') || status.toLowerCase().includes('fail') ? 'error' : 'info'}`}>
                {status}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;