import React, { useState } from 'react';

const EmailForm = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Subscribed:', email);
    alert('Thank you for joining our royal waiting list!');
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 w-full max-w-md mt-6">
      <input
        type="email"
        placeholder="Enter your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="flex-1 px-6 py-3 bg-transparent border border-royal-gold/40 text-royal-cream placeholder-royal-cream/50 rounded-lg focus:outline-none focus:border-royal-gold transition-colors font-sans"
      />
      <button
        type="submit"
        className="px-8 py-3 bg-royal-gold text-royal-brown font-medium rounded-lg hover:bg-[#c4a030] transition-colors duration-300 font-sans shadow-lg shadow-royal-gold/10"
      >
        Notify Me
      </button>
    </form>
  );
};

export default EmailForm;
