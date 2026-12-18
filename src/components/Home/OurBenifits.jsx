import { HiOutlineUserGroup, HiOutlineBadgeCheck, HiOutlinePlay } from 'react-icons/hi';

const benefits = [
  {
    icon: HiOutlineUserGroup,
    title: 'Expert Instructors',
    text: 'Learn from industry professionals with real-world experience.',
  },
  {
    icon: HiOutlineBadgeCheck,
    title: 'Verified Certificates',
    text: 'Earn certificates that are recognized by top companies worldwide.',
  },
  {
    icon: HiOutlinePlay,
    title: 'Lifetime Access',
    text: 'Learn at your own pace with lifetime access to all your courses.',
  },
];

const OurBenifits = () => (
  <section className="relative overflow-hidden bg-white py-24">
    <div className="relative mx-auto max-w-7xl px-4">
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">Our Benefits</p>
        <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
          Why Choose Mentora?
        </h2>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {benefits.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="group rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100"
          >
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600 transition group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white">
              <Icon />
            </span>
            <h3 className="mt-6 text-xl font-bold text-slate-900">{title}</h3>
            <p className="mt-3 leading-relaxed text-slate-500">{text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default OurBenifits;