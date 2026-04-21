import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function AppointmentPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        alert('Thank you! Your appointment request has been submitted successfully.');
        setFormData({ fullName: '', email: '', phone: '', service: '', message: '' });
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Could not connect to the server. Please check if the backend is running.');
    }
  };

  return (
    <div className="min-h-screen bg-medical-light">
      <Navbar />
      <main className="section-padding flex items-center justify-center">
        <div className="w-full max-w-4xl grid lg:grid-cols-2 overflow-hidden rounded-[3rem] bg-white shadow-2xl">
          {/* Info Side */}
          <div className="bg-slate-900 p-10 text-white lg:p-16">
            <h1 className="text-3xl font-extrabold md:text-4xl lg:text-5xl">Book a Consultation</h1>
            <p className="mt-6 text-slate-300 text-lg">
              Take the first step towards a healthier you. Fill out the form and we'll get back to you within 24 hours.
            </p>
            <div className="mt-12 space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/10 text-green-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <p>+91 98765 43210</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/10 text-green-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                </div>
                <p>consult@anandkumar.com</p>
              </div>
            </div>
            
            <div className="mt-16 rounded-2xl bg-white/5 p-6 border border-white/10">
              <p className="text-sm font-bold text-green-400 uppercase tracking-widest">Office Hours</p>
              <div className="mt-4 flex justify-between text-sm text-slate-400">
                <span>Mon — Sat</span>
                <span>10:00 AM — 07:00 PM</span>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-10 lg:p-16">
            <form onSubmit={handleSubmit} className="grid gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                <input 
                  type="text" 
                  name="fullName"
                  required
                  placeholder="John Doe" 
                  className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-6 py-4 text-slate-900 outline-none transition-all focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/5" 
                  onChange={handleChange}
                />
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    placeholder="john@example.com" 
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-6 py-4 text-slate-900 outline-none transition-all focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/5" 
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Phone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    placeholder="+91 00000 00000" 
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-6 py-4 text-slate-900 outline-none transition-all focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/5" 
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Service Required</label>
                <select 
                  name="service"
                  required
                  className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-6 py-4 text-slate-900 outline-none transition-all focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/5 appearance-none"
                  onChange={handleChange}
                >
                  <option value="">Select a service</option>
                  <option>Weight Loss Plan</option>
                  <option>Diabetes Nutrition</option>
                  <option>Thyroid Diet Support</option>
                  <option>Lifestyle Consultation</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Health Concerns</label>
                <textarea 
                  name="message"
                  required
                  rows="4" 
                  placeholder="Tell us about your goals..." 
                  className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-6 py-4 text-slate-900 outline-none transition-all focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/5" 
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="btn-primary w-full py-4 text-base mt-4 shadow-green-500/20 shadow-lg hover:shadow-green-500/40">
                Confirm Appointment
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
