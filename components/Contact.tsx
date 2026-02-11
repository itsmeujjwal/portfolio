
import React, { useState, useEffect } from 'react';
import emailjs from 'emailjs-com';
import { SocialLink } from '../types';

interface ContactProps {
  socials: SocialLink[];
}

const Contact: React.FC<ContactProps> = ({ socials }) => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    emailjs.init('oz_ahU06ooe_zncMj');
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const templateParams = {
      to_email: 'thakurujjawal123@gmail.com',
      from_name: formState.name,
      from_email: formState.email,
      message: formState.message,
    };

    emailjs.send('service_7gr6n88', 'template_t4lzjvb', templateParams)
      .then(() => {
        setIsSent(true);
        setTimeout(() => setIsSent(false), 5000);
        setFormState({ name: '', email: '', message: '' });
      })
      .catch(() => {
        setError('Failed to send message. Please try again.');
      });
  };

  return (
    <div className="space-y-12">
      <div className="text-center md:text-left space-y-4">
        <h2 className="text-4xl font-bold">Let's <span className="text-indigo-500">Connect</span></h2>
        <p className="text-slate-400 max-w-xl">I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 space-y-8">
          <div className="glass p-8 rounded-xl space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-500 text-sm uppercase tracking-widest">Email Me</p>
                <p className="text-lg font-bold">thakurujjawal123@gmail.com</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-500 text-sm uppercase tracking-widest">Location</p>
                <p className="text-lg font-bold">Shankhamul,Kathmandu</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Social Media</h3>
            <div className="flex gap-4">
              {socials.map(social => (
                <a 
                  key={social.platform} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-slate-800 hover:bg-indigo-600 transition-all rounded-lg flex items-center justify-center border border-slate-700 hover:border-indigo-400 group"
                  aria-label={social.platform}
                >
                  <svg className="w-6 h-6 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Download Resume</h3>
            <a 
              href="/portfolio.pdf" 
              download
              className="inline-flex items-center gap-3 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-indigo-500/30"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
              Download Resume
            </a>
          </div>
        </div>

        <div className="flex-[1.5]">
          <form onSubmit={handleSubmit} className="glass p-8 rounded-xl space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formState.name}
                  onChange={e => setFormState({...formState, name: e.target.value})}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-white"
                  placeholder="Ujjawal Kumar Thakur"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={e => setFormState({...formState, email: e.target.value})}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-white"
                  placeholder="ujjawal@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">Message</label>
              <textarea 
                required
                rows={5}
                value={formState.message}
                onChange={e => setFormState({...formState, message: e.target.value})}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-white resize-none"
                placeholder="Hi Ujjawal, I'd like to discuss a project..."
              ></textarea>
            </div>
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}
            <button 
              type="submit"
              className={`w-full py-4 rounded-lg font-bold text-white transition-all transform hover:scale-[1.01] flex items-center justify-center gap-2 ${isSent ? 'bg-green-600' : 'bg-indigo-600 hover:bg-indigo-500'}`}
              disabled={isSent}
            >
              {isSent ? (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Message Sent!
                </>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
