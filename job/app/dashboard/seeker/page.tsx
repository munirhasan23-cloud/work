import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

export default function SeekerDashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <h1 className="text-3xl font-semibold text-slate-900">لوحة تحكم الباحثين عن عمل</h1>
          <p className="mt-3 text-slate-600">استعرض طلباتك، إدارة سيرتك الذاتية، وتابع فرص التوظيف.</p>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 p-6">
              <p className="text-sm text-slate-500">الوظائف المتقدمة عليها</p>
              <p className="mt-4 text-4xl font-semibold text-slate-900">7</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <p className="text-sm text-slate-500">السيرة الذاتية</p>
              <p className="mt-4 text-4xl font-semibold text-slate-900">محمّلة</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <p className="text-sm text-slate-500">التقييم</p>
              <p className="mt-4 text-4xl font-semibold text-slate-900">جيد جداً</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
