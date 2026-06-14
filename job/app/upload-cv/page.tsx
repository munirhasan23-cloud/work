import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function UploadCvPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-4xl px-5 py-10">
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <h1 className="text-3xl font-semibold text-slate-900">رفع السيرة الذاتية</h1>
          <p className="mt-3 text-slate-600">ارفع سيرتك الذاتية وكن جاهزاً للتقديم السريع على الوظائف.</p>

          <form className="mt-8 space-y-6">
            <div>
              <label className="mb-2 block text-sm font-semibold">الاسم الكامل</label>
              <input type="text" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold">البريد الإلكتروني</label>
              <input type="email" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold">رفع ملف السيرة الذاتية</label>
              <input type="file" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" />
            </div>
            <button className="rounded-2xl bg-primary px-6 py-3 text-white transition hover:bg-teal-700">حفظ السيرة الذاتية</button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
