import React, { useState } from 'react';

function EmailSection() {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [btnText, setBtnText] = useState('✉️ Send Email');
  const [animating, setAnimating] = useState(false);

  const sendEmail = () => {
    if (!to || !subject || !body) {
      alert('⚠️ Please fill in all fields before sending!');
      return;
    }

    setAnimating(true);
    setBtnText('✅ Email Sent Successfully!');

    setTimeout(() => {
      setBtnText('✉️ Send Email');
      setAnimating(false);
      setTo('');
      setSubject('');
      setBody('');
    }, 2000);
  };

 return (
  <>
    <div className="header">
      <div>
        <h2>Compose Email</h2>
        <p>Send professional emails with ease</p>
      </div>
    </div>
    <div className="content">
      <div className="email-form">
        <div className="form-group">
          <label>Recipient</label>
          <input
            type="email"
            id="emailTo"
            placeholder="recipient@example.com"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Subject</label>
          <input
            type="text"
            id="emailSubject"
            placeholder="Enter email subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Message</label>
          <textarea
            id="emailBody"
            placeholder="Write your message here..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
          ></textarea>
        </div>
        <button
          className="email-btn"
          id="sendEmailBtn"
          onClick={sendEmail}
          style={{ animation: animating ? 'successPulse 0.5s' : '' }}
        >
          {btnText}
        </button>
      </div>
    </div>
  </>
);
}

export default EmailSection;