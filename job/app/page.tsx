import Link from 'next/link';
import JobCard from '../components/JobCard';
import JobFilters from '../components/JobFilters';

const jobs = [
  {
    id: '1',
    title: 'مهندس برمجيات React',
    company: 'شركة التقنية العربية',
    location: 'الرياض',
    type: 'دوام كامل',
    salary: '10,000 - 15,000 ريال',
  },
  {
    id: '2',
    title: 'مصمم تجربة المستخدم',
    company: 'ابتكار ديجيتال',
    location: 'جدة',
    type: 'دوام جزئي',
    salary: '8,000 - 12,000 ريال',
  },
  {
    id: '3',
    title: 'مدير تسويق إلكتروني',
    company: 'نسق سمارت',
    location: 'الدمام',
    type: 'عن بعد',
    salary: 'ثابت + عمولة',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <section className="rounded-3xl bg-[#064e59] p-10 text-white shadow-soft">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">مرحباً بك في منصة الوظائف العربية</p>
          <h1 className="mt-6 text-5xl font-semibold leading-tight">ابحث عن وظيفتك القادمة أو انشر إعلان وظيفة بكل سهولة</h1>
          <p className="mt-5 text-lg text-cyan-100">منصة مخصصة لأصحاب العمل والباحثين عن عمل، نظام إدارة طلبات التوظيف كامل باللغة العربية.</p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-soft">
            <form className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold">ابحث عن وظيفة أو شركة</label>
                <input
                  type="text"
                  placeholder="مثال: مهندس، تسويق، مبيعات"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">الموقع</label>
                <input
                  type="text"
                  placeholder="الرياض، جدة، عن بعد"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary"
                />
              </div>
              <button className="w-full rounded-2xl bg-primary px-5 py-3 text-white transition hover:bg-teal-700">ابحث الآن</button>
            </form>
          </div>

          <div className="rounded-3xl bg-cyan-900/90 p-6 text-cyan-50 shadow-soft">
            <h2 className="text-2xl font-semibold">ابدأ الآن</h2>
            <p className="mt-4 leading-7">انشر وظيفة، ارفع سيرتك الذاتية، وتواصل مع أفضل الشركات العربية.</p>
            <div className="mt-6 space-y-3">
              <Link href="/register" className="block rounded-2xl bg-white px-5 py-3 text-center font-semibold text-slate-900 transition hover:bg-slate-100">
                إنشاء حساب جديد
              </Link>
              <Link href="/login" className="block rounded-2xl border border-white px-5 py-3 text-center font-semibold transition hover:bg-white/10">
                تسجيل دخول
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-10 lg:grid-cols-[1fr_2fr]">
        <aside className="rounded-3xl bg-white p-6 shadow-soft">
          <h3 className="text-2xl font-semibold">فلتر الوظائف</h3>
          <JobFilters />
        </aside>

        <div className="space-y-6">
          <div className="rounded-3xl bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold">وظائف مميزة</h3>
                <p className="mt-2 text-slate-600">أفضل الفرص المتاحة الآن لجميع التخصصات.</p>
              </div>
              <Link href="/jobs" className="text-primary font-semibold">
                عرض كل الوظائف
              </Link>
            </div>

            <div className="mt-6 space-y-4">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>

          <section className="rounded-3xl bg-[#0f172a] p-8 text-white shadow-soft">
            <h3 className="text-2xl font-semibold">لأصحاب العمل</h3>
            <p className="mt-4 text-slate-300">أنشئ إعلان وظيفة واستقبل طلبات التوظيف من الباحثين بسهولة وسرعة.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/post-job" className="rounded-2xl bg-white px-5 py-3 text-center font-semibold text-slate-900 transition hover:bg-slate-100">
                انشر وظيفة الآن
              </Link>
              <Link href="/dashboard/employer" className="rounded-2xl border border-white px-5 py-3 text-center font-semibold transition hover:bg-white/10">
                لوحة التحكم
              </Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
