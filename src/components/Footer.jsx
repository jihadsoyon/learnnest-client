'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { HiOutlineBookOpen, HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import { FaXTwitter, FaLinkedinIn, FaYoutube, FaGithub } from 'react-icons/fa6';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Courses', href: '/courses' },
  { label: 'Add Course', href: '/add-course' },
  { label: 'Dashboard', href: '/dashboard' },
];

const supportLinks = [
  { label: 'Help Center', href: '#' },
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Contact Support', href: '#' },
];

const socials = [
  { icon: FaXTwitter, label: 'X', href: '#' },
  { icon: FaLinkedinIn, label: 'LinkedIn', href: '#' },
  { icon: FaYoutube, label: 'YouTube', href: '#' },
  { icon: FaGithub, label: 'GitHub', href: '#' },
];

const columnTitle = 'mb-5 text-xs font-black uppercase tracking-[0.25em] text-blue-400';
const linkClass =
  'group inline-flex items-center gap-2 text-slate-400 transition duration-300 hover:translate-x-1 hover:text-white';

const FooterLinks = ({ title, items }) => (
  <div>
    <h3 className={columnTitle}>{title}</h3>
    <ul className="space-y-3">
      {items.map(({ label, href }) => (
        <li key={label}>
          <Link href={href} className={linkClass}>
            <span className="h-px w-0 bg-blue-400 transition-all duration-300 group-hover:w-3" />
            {label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('Thanks for subscribing!');
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-slate-950 to-slate-900 px-6 pb-8 pt-20 text-slate-400 md:px-16">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Brand + newsletter */}
        <div className="grid gap-12 md:grid-cols-2 md:items-end">
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <Image src="/assets/logo.png" width={50} height={50} alt="logo" />
              <span className="text-3xl font-black tracking-tight text-white">
                learn<span className="text-blue-400">nest</span>
              </span>
            </Link>
            <p className="mt-5 max-w-md leading-relaxed">
              Expert-led courses that help you build real skills and grow your career, one lesson at a time.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <h3 className={columnTitle}>Stay in the loop</h3>
            <p className="mb-5 text-sm">Get new course drops and learning tips straight to your inbox.</p>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/60 p-1.5 pl-5 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-900/40"
            >
              <HiOutlineMail className="shrink-0 text-lg text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-900/50 transition hover:scale-105"
              >
                Subscribe
              </button>
            </form>

            {status && <p className="mt-3 text-sm text-blue-400">{status}</p>}
          </div>
        </div>

        {/* Link columns */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-14 sm:grid-cols-2 md:grid-cols-3">
          <FooterLinks title="Quick Links" items={quickLinks} />
          <FooterLinks title="Support" items={supportLinks} />

          <div>
            <h3 className={columnTitle}>Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-blue-400">
                  <HiOutlineMail />
                </span>
                support@learnnest.com
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-blue-400">
                  <HiOutlinePhone />
                </span>
                +880 1700 000000
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-blue-400">
                  <HiOutlineLocationMarker />
                </span>
                Dhaka, Bangladesh
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm">© {new Date().getFullYear()} learnnest Inc. All rights reserved.</p>

          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <Icon />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;