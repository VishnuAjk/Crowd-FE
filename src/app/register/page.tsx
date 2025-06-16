'use client';

import { useState } from 'react';
import { registerUser } from '../../lib/api';
import Navbar from '../../components/Navbar';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await registerUser(form.username, form.email, form.password);
      setSuccess('Registration successful! Please login.');
      setTimeout(() => {
        router.push('/login');
      }, 1500); // Show success for 1.5s before redirect
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center justify-center min-h-[100vh] bg-gradient-to-br from-black via-neutral-900 to-gray-900">
        <div className="bg-neutral-900 shadow-2xl border border-neutral-800 rounded-xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 text-white text-center">Register</h2>
          {/* Themed feedback messages */}
          {(error || success) && (
            <div
              className={`
                mb-4 text-center rounded py-2 px-4 font-medium
                ${error ? 'bg-red-900/40 text-red-400 border border-red-800' : ''}
                ${success ? 'bg-green-900/40 text-green-400 border border-green-800' : ''}
              `}
            >
              {error || success}
            </div>
          )}
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="border border-neutral-700 bg-black text-white px-4 py-2 rounded placeholder-gray-400 focus:outline-none focus:border-indigo-600"
              value={form.username}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="border border-neutral-700 bg-black text-white px-4 py-2 rounded placeholder-gray-400 focus:outline-none focus:border-indigo-600"
              value={form.email}
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="border border-neutral-700 bg-black text-white px-4 py-2 rounded placeholder-gray-400 focus:outline-none focus:border-indigo-600"
              value={form.password}
              onChange={handleChange}
            />
            <button
              type="submit"
              className="bg-white text-black rounded py-2 font-semibold hover:bg-neutral-800 hover:text-white border border-white transition"
            >
              Register
            </button>
          </form>
          <p className="mt-4 text-center text-gray-400">
            Already have an account?{' '}
            <a href="/login" className="text-white underline hover:text-indigo-400">
              Login here
            </a>
          </p>
        </div>
      </main>
    </>
  );
}
