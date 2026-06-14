import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function PostJobPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-4xl px-5 py-10">
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <h1 className="text-3xl font-semibold text-slate-900">نشر وظيفة جديدة</h1>
          <p className="mt-3 text-slate-600">املأ النموذج لتصل إلى الباحثين عن عمل بسهولة.</p>

          <form className="mt-8 space-y-6">
            <div>
              <label className="mb-2 block text-sm font-semibold">عنوان الوظيفة</label>
              <input type="text" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold">اسم الشركة</label>
              <input type="text" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">الموقع</label>
                <input type="text" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">نوع الوظيفة</label>
                <select className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary">
                  <option>دوام كامل</option>
                  <option>دوام جزئي</option>
                  <option>عن بعد</option>
                  <option>عقد</option>
                </select>
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold">وصف الوظيفة</label>
              <textarea rows={6} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary"></textarea>
            </div>
            <button className="rounded-2xl bg-primary px-6 py-3 text-white transition hover:bg-teal-700">نشر الوظيفة</button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
