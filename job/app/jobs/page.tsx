import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import JobCard from '../../components/JobCard';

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
    title: 'محلل بيانات',
    company: 'بيانات وحلول',
    location: 'جدة',
    type: 'دوام جزئي',
    salary: '8,000 - 11,000 ريال',
  },
];

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-7xl px-5 py-10">
        <div className="rounded-3xl bg-white p-6 shadow-soft">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900">جميع الوظائف</h1>
              <p className="mt-2 text-slate-600">تصفح فرص العمل المتاحة وقم بالتقديم مباشرة.</p>
            </div>
            <Link href="/post-job" className="rounded-2xl bg-primary px-5 py-3 text-white transition hover:bg-teal-700">
              انشر وظيفة جديدة
            </Link>
          </div>

          <div className="mt-8 grid gap-4">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
