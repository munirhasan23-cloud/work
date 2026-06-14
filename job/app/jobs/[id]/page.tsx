import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

type PageProps = {
  params: {
    id: string;
  };
};

export default function JobDetailsPage({ params }: PageProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-10">
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900">تفاصيل الوظيفة</h1>
              <p className="mt-2 text-slate-600">الرقم المرجعي: {params.id}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-700">دوام كامل</span>
          </div>

          <div className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">مهندس برمجيات React</h2>
              <p className="mt-4 leading-7 text-slate-700">نبحث عن مطور متمرس في React للعمل مع فريق تقني مبدع على مشاريع ويب حديثة. ستشارك في بناء واجهات مستخدم تفاعلية وتكامل مع API.</p>
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">المهام الأساسية</h3>
                  <ul className="mt-3 list-disc space-y-2 pr-5 text-slate-700">
                    <li>تصميم وتطوير مكونات واجهة المستخدم.</li>
                    <li>المشاركة في تخطيط الحلول التقنية.</li>
                    <li>التعاون مع فريق المنتج والتصميم.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">المؤهلات المطلوبة</h3>
                  <ul className="mt-3 list-disc space-y-2 pr-5 text-slate-700">
                    <li>خبرة قوية في React وTypeScript.</li>
                    <li>فهم جيد للممارسات الحديثة في الويب.</li>
                    <li>القدرة على العمل بشكل مستقل ضمن فريق.</li>
                  </ul>
                </div>
              </div>
            </div>

            <aside className="rounded-3xl bg-slate-50 p-6 shadow-sm">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-500">الشركة</p>
                  <p className="text-lg font-semibold text-slate-900">شركة التقنية العربية</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">الموقع</p>
                  <p className="text-lg font-semibold text-slate-900">الرياض</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">الراتب</p>
                  <p className="text-lg font-semibold text-slate-900">10,000 - 15,000 ريال</p>
                </div>
                <button className="w-full rounded-2xl bg-primary px-5 py-3 text-white transition hover:bg-teal-700">التقديم الآن</button>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
