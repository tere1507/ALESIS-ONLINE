import React, { useState } from 'react';
import { Meteor } from 'meteor/meteor';
import { toast } from 'react-toastify';
import { X, UserPlus } from 'lucide-react';

export const ContactModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({ name: '', email: '', address: '', photoUrl: '' });
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });//e.target.name → "email" /e.target.value → "tesa@gmail.com" -->Se construye { email: "tesa@gmail.com" }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await Meteor.callAsync('contacts.insert', form);
      toast.success("Contact insert whit success! 🚀");
      setForm({ name: '', email: '', address: '', photoUrl: '' });
      onClose();
    } catch (err) {
      toast.error(err.reason || "Error to be insert contact.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-slate-800 rounded-lg p-8 w-full max-w-md relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <X />
        </button>

        <div className="flex items-center mb-6">
          <UserPlus className="w-8 h-8 text-cyan-400 mr-4" />
          <h2 className="text-2xl font-bold text-white">New Contact</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="w-full mb-3 p-3 bg-slate-700 rounded" required />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full mb-3 p-3 bg-slate-700 rounded" required />
          <input name="address" placeholder="Address" value={form.address} onChange={handleChange} className="w-full mb-3 p-3 bg-slate-700 rounded" required />
          <input name="photoUrl" placeholder="Photo (URL)" value={form.photoUrl} onChange={handleChange} className="w-full mb-3 p-3 bg-slate-700 rounded" required />

          <button type="submit" disabled={isLoading} className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded">
            {isLoading ? "Saving..." : "Save Contact"}
          </button>
        </form>
      </div>
    </div>
  );
};
