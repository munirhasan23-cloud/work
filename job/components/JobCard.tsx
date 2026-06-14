import Link from 'next/link';
import type { Job } from '../types';

export default function JobCard({ job }: { job: Job }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:shadow-soft">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{job.title}</h3>
          <p className="mt-2 text-slate-600">{job.company} • {job.location}</p>
        </div>
        <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">{job.type}</div>
      </div>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-slate-700">{job.salary ?? 'راتب يتم الاتفاق عليه'}</p>
        <Link href={`/jobs/${job.id}`} className="rounded-2xl bg-primary px-5 py-3 text-white transition hover:bg-teal-700">
          عرض التفاصيل
        </Link>
      </div>
    </div>
  );
}
