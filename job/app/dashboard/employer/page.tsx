import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

export default function EmployerDashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <h1 className="text-3xl font-semibold text-slate-900">لوحة التحكم لأصحاب العمل</h1>
          <p className="mt-3 text-slate-600">تابع إعلاناتك، استعرض الطلبات، وتواصل مع المرشحين.</p>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 p-6">
              <p className="text-sm text-slate-500">إعلانات نشطة</p>
              <p className="mt-4 text-4xl font-semibold text-slate-900">12</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <p className="text-sm text-slate-500">طلبات التقديم</p>
              <p className="mt-4 text-4xl font-semibold text-slate-900">48</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <p className="text-sm text-slate-500">وظائف جديدة</p>
              <p className="mt-4 text-4xl font-semibold text-slate-900">3</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
