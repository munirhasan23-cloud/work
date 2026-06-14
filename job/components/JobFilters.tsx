export default function JobFilters() {
  return (
    <div className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-semibold">الكلمة المفتاحية</label>
        <input
          type="text"
          placeholder="مثال: مهندس، تسويق"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary"
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-semibold">الموقع</label>
        <select className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary">
          <option>الكل</option>
          <option>الرياض</option>
          <option>جدة</option>
          <option>الدمام</option>
          <option>عن بعد</option>
        </select>
      </div>
      <div>
        <label className="mb-2 block text-sm font-semibold">نوع الوظيفة</label>
        <select className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary">
          <option>الكل</option>
          <option>دوام كامل</option>
          <option>دوام جزئي</option>
          <option>عقد</option>
          <option>عن بعد</option>
        </select>
      </div>
      <button className="w-full rounded-2xl bg-primary px-5 py-3 text-white transition hover:bg-teal-700">تطبيق الفلاتر</button>
    </div>
  );
}
