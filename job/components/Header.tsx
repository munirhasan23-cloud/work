import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="text-xl font-bold text-slate-900">منصة التوظيف</Link>
        <nav className="flex items-center gap-3">
          <Link href="/jobs" className="text-slate-700 transition hover:text-primary">الوظائف</Link>
          <Link href="/post-job" className="text-slate-700 transition hover:text-primary">انشر وظيفة</Link>
          <Link href="/upload-cv" className="text-slate-700 transition hover:text-primary">رفع السيرة الذاتية</Link>
          <Link href="/login" className="rounded-2xl border border-slate-300 px-4 py-2 text-sm text-slate-700 transition hover:border-primary">تسجيل دخول</Link>
        </nav>
      </div>
    </header>
  );
}
