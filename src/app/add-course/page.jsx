'use client';

import { authClient } from '@/lib/auth-client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { HiOutlineBookOpen, HiOutlineChevronDown } from 'react-icons/hi';

const categories = [
  'Web Development',
  'Data Science',
  'Design',
  'Business',
  'AI/Machine Learning',
  'Personal Development',
];

const fieldClass =
  'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100';

const labelClass = 'mb-2 block text-sm font-bold text-slate-700';

const Field = ({ label, children, className = '' }) => (
  <div className={className}>
    <label className={labelClass}>{label}</label>
    {children}
  </div>
);

const AddCoursesPage = () => {
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const coursesData = Object.fromEntries(formData.entries());

    const { data: tokenData, error: tokenError } = await authClient.token();

    if (tokenError || !tokenData?.token) {
      alert('Login session পাওয়া যায়নি, আবার login করুন');
      return;
    }

    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/courses`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${tokenData.token}`,
      },
      body: JSON.stringify(coursesData),
    });

    if (!res.ok) {
      alert('Course save হয়নি, আবার চেষ্টা করুন');
      return;
    }

    router.push('/courses');
    router.refresh();
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/60 to-indigo-50 px-4 py-16">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />

      <div className="relative mx-auto max-w-2xl rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-[0_30px_70px_-25px_rgba(37,99,235,0.35)] backdrop-blur-xl md:p-12">
        <div className="text-center">
          <div className="flex justify-center">
            <Image src="/assets/logo.png" width={50} height={50} alt="logo" />
          </div>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900">
            Create New <span className="text-blue-600">Course</span>
          </h1>
          <p className="mt-2 text-slate-500">Share your knowledge with the world</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <Field label="Course Title">
            <input
              required
              name="title"
              type="text"
              placeholder="e.g. Next.js 15 Masterclass"
              className={fieldClass}
            />
          </Field>

          <Field label="Description">
            <textarea
              required
              name="description"
              rows={5}
              placeholder="What will students learn in this course?"
              className={`${fieldClass} resize-none`}
            />
          </Field>

          <div className="grid gap-6 md:grid-cols-2">
            <Field label="Thumbnail URL">
              <input
                required
                name="thumbnail"
                type="url"
                placeholder="https://images.unsplash.com/..."
                className={fieldClass}
              />
            </Field>

            <Field label="Category">
              <div className="relative">
                <select required name="category" defaultValue="" className={`${fieldClass} appearance-none pr-11`}>
                  <option value="" disabled>
                    Select a category
                  </option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <HiOutlineChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>
            </Field>

            <Field label="Price ($)">
              <input
                required
                name="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                className={fieldClass}
              />
            </Field>

            <Field label="Duration">
              <input
                required
                name="duration"
                type="text"
                placeholder="e.g. 12h 30m"
                className={fieldClass}
              />
            </Field>
          </div>

          <div className="flex flex-col-reverse gap-4 pt-4 md:flex-row md:items-center md:justify-between">
            <button
              type="button"
              className="rounded-2xl px-6 py-3 font-bold text-slate-700 transition hover:bg-slate-100 md:w-40"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 font-bold text-white shadow-lg shadow-blue-300/60 transition hover:-translate-y-0.5 hover:shadow-blue-400/70"
            >
              Publish Course
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default AddCoursesPage;