'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineUser, HiOutlinePhotograph, HiOutlineEye, HiOutlineEyeOff, HiOutlineCheckCircle } from 'react-icons/hi';
import { FaGoogle } from 'react-icons/fa';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

const perks = [
  'Access 1,000+ expert-led courses',
  'Learn at your own pace, anytime',
  'Earn verified certificates',
];

const wrapperClass =
  'group flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100';

const inputClass = 'w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none';

const TextField = ({ label, icon: Icon, name, type = 'text', placeholder }) => (
  <label className="block">
    <span className="mb-2 block text-sm font-bold text-slate-700">{label}</span>
    <div className={wrapperClass}>
      <Icon className="shrink-0 text-lg text-slate-400 transition group-focus-within:text-blue-600" />
      <input name={name} type={type} placeholder={placeholder} className={inputClass} />
    </div>
  </label>
);

const PasswordField = ({ label, name, placeholder }) => {
  const [visible, setVisible] = useState(false);

  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-slate-700">{label}</span>
      <div className={wrapperClass}>
        <HiOutlineLockClosed className="shrink-0 text-lg text-slate-400 transition group-focus-within:text-blue-600" />
        <input
          name={name}
          type={visible ? 'text' : 'password'}
          placeholder={placeholder}
          className={inputClass}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="shrink-0 text-slate-400 transition hover:text-blue-600"
        >
          {visible ? <HiOutlineEyeOff className="text-lg" /> : <HiOutlineEye className="text-lg" />}
        </button>
      </div>
    </label>
  );
};

const SignupPage = () => {
  const router = useRouter()

  const handleSignup = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const finalData = Object.fromEntries(formData.entries())
    console.log(finalData);

    const { data, error } = await authClient.signUp.email({
      name: finalData.name, // required, The name of the user.
      email: finalData.email, // required, The email address of the user.
      password: finalData.password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
      image: finalData.image, // An optional profile image of the user.
      callbackURL: "/", // An optional URL to redirect to after the user signs up.
    });

    if (data) {
      router.push('/');
    }

  }


    const handleGoogleSignUp = async () => {
    const data = await authClient.signIn.social({
      provider: "google",
    });
  }


  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/60 to-indigo-50 px-4 py-16">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2">
        {/* Brand panel */}
        <section className="relative hidden overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 p-10 text-white shadow-[0_40px_80px_-25px_rgba(37,99,235,0.6)] lg:block">
          <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

          <div className="relative">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
              <Image src="/assets/logo.png" width={44} height={44} alt="learnnest logo" />
            </div>

            <p className="mt-10 text-xs font-black uppercase tracking-[0.3em] text-blue-200">Join learnnest</p>
            <h2 className="mt-3 text-4xl font-black leading-tight">
              Your next skill starts <span className="text-cyan-200">here.</span>
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-blue-100">
              Create a free account and start learning from instructors who work in the industry.
            </p>

            <ul className="mt-10 space-y-4">
              {perks.map((perk) => (
                <li key={perk} className="flex items-center gap-3 font-semibold">
                  <HiOutlineCheckCircle className="shrink-0 text-xl text-cyan-200" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Form */}
        <section>

          <div className="rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-[0_30px_70px_-25px_rgba(37,99,235,0.35)] backdrop-blur-xl md:p-10">
            <form className="space-y-5" onSubmit={handleSignup}>
              <TextField label="Full Name" name="name" icon={HiOutlineUser} placeholder="Enter your name" />
              <TextField label="Image URL" name="image" icon={HiOutlinePhotograph} placeholder="Enter your image url" />
              <TextField label="Email Address" name="email" type="email" icon={HiOutlineMail} placeholder="Enter your email" />
              <PasswordField label="Password" name="password" placeholder="Create a password" />

              <button
                type="submit"
                className="mt-2 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-4 font-bold text-white shadow-lg shadow-blue-300/60 transition hover:-translate-y-0.5 hover:shadow-blue-400/70"
              >
                Create Account
              </button>
            </form>

            <div className="my-6 flex items-center gap-4">
              <span className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Or sign up with</span>
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            <button
              type="button"
              onClick={handleGoogleSignUp}
              className="group flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white py-3.5 font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100"
            >
              <FaGoogle className="text-red-500 transition group-hover:scale-110" />
              Sign up with Google
            </button>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{' '}
              <Link href="/login" className="font-bold text-blue-600 underline-offset-4 hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
};

export default SignupPage;