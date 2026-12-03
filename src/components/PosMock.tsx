import { motion } from 'framer-motion'

// Illustrative recreation of the TENDO'S owner dashboard. All numbers and names are made-up sample data.
const nav = ['الرئيسية', 'الموافقات', 'الورديات', 'الموظفين', 'المنيو', 'المخزون', 'التقارير', 'العملاء', 'المستخدمين', 'الإعدادات']
const bars = [38, 62, 48, 80, 66, 92, 74]
const days = ['سبت', 'أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة']
const top = [
  { n: 'صنف رقم ١', w: 92 },
  { n: 'صنف رقم ٢', w: 74 },
  { n: 'صنف رقم ٣', w: 58 },
  { n: 'صنف رقم ٤', w: 41 },
]

export function PosMock() {
  return (
    <div className="pos" dir="rtl" aria-label="TENDO'S owner dashboard, illustrative sample data">
      <aside className="pos-side">
        <div className="pos-brand">
          <span className="pos-logo">T</span>
          <div>
            <b>TENDO'S</b>
            <small>لوحة صاحب المطعم</small>
          </div>
        </div>
        {nav.map((n, i) => (
          <div key={n} className={'pos-nav' + (i === 0 ? ' on' : '')}>
            <i />
            {n}
          </div>
        ))}
      </aside>
      <div className="pos-main">
        <div className="pos-top">
          <b>الرئيسية</b>
          <small>أهلاً يا Admin</small>
        </div>
        <div className="pos-tabs">
          {['النهارده', 'أمس', 'الأسبوع', 'الشهر', 'فترة'].map((t) => (
            <span key={t} className={t === 'الأسبوع' ? 'on' : ''}>{t}</span>
          ))}
        </div>
        <div className="pos-kpis">
          {[
            ['إجمالي المبيعات', '00,000'],
            ['عدد الطلبات', '000'],
            ['متوسط الفاتورة', '000'],
          ].map(([l, v], i) => (
            <motion.div key={l} className="pos-kpi" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 * i }}>
              <small>{l}</small>
              <b>{v}</b>
            </motion.div>
          ))}
        </div>
        <div className="pos-row">
          <div className="pos-card">
            <b>الأكثر مبيعاً</b>
            {top.map((t) => (
              <div key={t.n} className="pos-top-row">
                <span>{t.n}</span>
                <motion.em initial={{ width: 0 }} whileInView={{ width: t.w + '%' }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} />
              </div>
            ))}
          </div>
          <div className="pos-card">
            <b>مبيعات الفترة</b>
            <div className="pos-bars">
              {bars.map((h, i) => (
                <div key={i}>
                  <motion.span initial={{ height: 0 }} whileInView={{ height: h + '%' }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 * i }} />
                  <small>{days[i]}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="pos-alert">⚠ خامات تحت الحد الأدنى · صنف ١، صنف ٢، صنف ٣</div>
      </div>
    </div>
  )
}
