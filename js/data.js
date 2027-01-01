// All site text and app data. To add an app or change a status, edit only this file.
const LINKS = {
  site: 'https://drhamdymahdy.github.io/EHA-Apps/',
  rosterWeb: 'https://drhamdymahdy.github.io/EHA-Apps/rouster/',
  rosterFiles: 'https://github.com/DrHamdyMahdy/EHA-Apps/releases/download/roster-v2.0.0/',
  labFiles: 'https://github.com/DrHamdyMahdy/EHA-Apps/releases/download/lab-v2.2.0/',
  mail: 'hamdymahdy.yaqeen@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hamdy-mahdy-5a2435168/',
};

const STATUS = {
  stable: { en: 'Stable version', ar: 'نسخة مستقرة' },
  soon: { en: 'First version coming soon', ar: 'النسخة الأولية قريبًا' },
  dev: { en: 'In development', ar: 'تحت التطوير' },
};

const T = {
  en: {
    lang: 'عربي', langLabel: 'التبديل إلى العربية', home: 'EHA Apps, home page', skip: 'Skip to content',
    title: 'EHA Apps', metaTitle: 'EHA Apps: tools for Egypt Healthcare Authority staff',
    apps: 'Apps', downloads: 'Downloads', about: 'About', menu: 'All apps', search: 'Search apps', noMatch: 'No app matches this search.', close: 'Close',
    trial: 'Unofficial trial version',
    h1: 'The work behind the care.',
    lead: 'Six tools for rosters, bills, medicines and supplies, made for the staff of the Egypt Healthcare Authority.',
    hint: 'Scroll to move through the day',
    goal: 'Six tools, one goal ahead.', goalAlt: 'Egypt Vision 2030 logo',
    fan: 'One shift, six tools.',
    night: 'Ready for tonight’s shift.', viewApp: 'View app',
    aboutH: 'About this site',
    about1: 'EHA Apps brings together software designed to support the staff of the Egypt Healthcare Authority across its different sectors. Each application helps to remove obstacles and speed up the tasks that staff carry out regularly.',
    about2: 'The site aims to encourage digital transformation and automation within the Authority, as a step towards the future of healthcare in Egypt and in fulfilment of the vision of the New Republic, Egypt Vision 2030.',
    allH: 'All applications',
    eha: 'Egypt Healthcare Authority', country: 'Arab Republic of Egypt', rights: 'All rights reserved © 2026',
    credit: 'Design and programming', creditName: 'Dr. Hamdy Mahdy', creditDept: 'Revenue Cycle Management Department', creditPlace: 'El Tal Al-Kabir Specialized Hospital', siteH: 'Website', homeLink: 'Home', contact: 'Contact', email: 'Email',
    does: 'What it does', inside: 'Inside the app', planned: 'How it will work', sample: 'All names and figures shown are samples.', billH: 'A sample bill',
    getIt: 'Download', started: 'Download started', openWeb: 'Open in the browser',
    size: 'File size', version: 'Version', system: 'System', win: 'Windows 10 or 11, 64-bit', apk: 'Android', ios: 'iPhone and iPad', noDl: 'No download needed', openIos: 'Open Rouster Maker',
    apkH: 'Installing on Android', apkSteps: ['Open the downloaded file.', 'If Android asks, allow installation from this source.', 'Select “Install”.'],
    iosHelp: [
      ['Use it without downloading', ['Open the app in Safari on your iPhone.', 'Start working straight away. There is nothing to download from the App Store.']],
      ['Install it like an app', ['In Safari, tap the Share button.', 'Choose “Add to Home Screen”, then tap “Add”.', 'Open the app from its new icon and create your rosters there.']],
      ['Use it offline', ['After adding it, open it once from its icon while connected to the internet.', 'From then on, it opens and works without a connection.']],
    ],
    progress: 'Not available to download yet.', other: 'Other applications', notFound: 'This app was not found.', backHome: 'Go to the home page', loading: 'Loading image',
    zoom: 'Enlarge image',
  },
  ar: {
    lang: 'English', langLabel: 'Switch to English', home: 'تطبيقات الهيئة، الصفحة الرئيسية', skip: 'الانتقال إلى المحتوى',
    title: 'تطبيقات الهيئة', metaTitle: 'تطبيقات الهيئة: أدوات للعاملين بالهيئة العامة للرعاية الصحية',
    apps: 'التطبيقات', downloads: 'التحميل', about: 'عن الموقع', menu: 'كل التطبيقات', search: 'ابحث عن تطبيق', noMatch: 'لا يوجد تطبيق مطابق للبحث.', close: 'إغلاق',
    trial: 'نسخة تجريبية غير رسمية',
    h1: 'العمل الذي يقف خلف الرعاية.',
    lead: 'ستة تطبيقات للجداول والفواتير والأدوية والمستلزمات، صُمِّمت للعاملين بالهيئة العامة للرعاية الصحية.',
    hint: 'مرِّر لأسفل لتنتقل عبر ساعات اليوم',
    goal: 'ستة تطبيقات، وهدف واحد أمامنا.', goalAlt: 'شعار رؤية مصر 2030',
    fan: 'يوم عمل واحد، وستة تطبيقات.',
    night: 'جاهزة لوردية الليلة.', viewApp: 'عرض التطبيق',
    aboutH: 'عن الموقع',
    about1: 'يضم هذا الموقع مجموعة من التطبيقات المصمَّمة لمساعدة العاملين بالهيئة العامة للرعاية الصحية في مختلف القطاعات، إذ يسهم كل تطبيق في تذليل العقبات وتسريع المهام التي يقوم بها العاملون بالهيئة بصفة دورية.',
    about2: 'ويهدف الموقع إلى تشجيع التحول الرقمي والأتمتة داخل الهيئة، بوصفهما خطوة نحو مستقبل الرعاية الصحية في مصر، وتحقيقًا لرؤية الجمهورية الجديدة، رؤية مصر 2030.',
    allH: 'جميع التطبيقات',
    eha: 'الهيئة العامة للرعاية الصحية', country: 'جمهورية مصر العربية', rights: 'جميع الحقوق محفوظة © 2026',
    credit: 'تصميم وبرمجة', creditName: 'د/ حمدي مهدي', creditDept: 'إدارة دورة الإيرادات', creditPlace: 'مستشفى التل الكبير التخصصي', siteH: 'الموقع', homeLink: 'الرئيسية', contact: 'للتواصل', email: 'البريد الإلكتروني',
    does: 'ماذا يقدّم التطبيق', inside: 'من داخل التطبيق', planned: 'كيف سيعمل التطبيق', sample: 'جميع الأسماء والأرقام الظاهرة في الصور بيانات تجريبية.', billH: 'نموذج للفاتورة',
    getIt: 'تحميل', started: 'بدأ التحميل', openWeb: 'فتح في المتصفح',
    size: 'حجم الملف', version: 'الإصدار', system: 'نظام التشغيل', win: 'ويندوز 10 أو 11، إصدار 64 بت', apk: 'أندرويد', ios: 'آيفون وآيباد', noDl: 'لا يحتاج إلى تحميل', openIos: 'فتح Rouster Maker',

    apkH: 'التثبيت على أندرويد', apkSteps: ['افتح الملف بعد تحميله.', 'إذا طلب أندرويد الإذن، فاسمح بالتثبيت من هذا المصدر.', 'اختر «تثبيت».'],
    iosHelp: [
      ['الاستخدام دون تحميل', ['افتح التطبيق في متصفح Safari على الآيفون.', 'ابدأ العمل مباشرةً، فلا حاجة إلى تحميل أي شيء من App Store.']],
      ['التثبيت مثل أي تطبيق', ['في متصفح Safari، اضغط على زر المشاركة.', 'اختر «إضافة إلى الشاشة الرئيسية»، ثم اضغط «إضافة».', 'افتح التطبيق من أيقونته الجديدة، وأنشئ جداولك من خلالها.']],
      ['الاستخدام دون إنترنت', ['بعد إضافته، افتحه مرة واحدة من أيقونته أثناء الاتصال بالإنترنت.', 'بعد ذلك يفتح التطبيق ويعمل دون اتصال.']],
    ],
    progress: 'غير متاح للتحميل بعد.', other: 'تطبيقات أخرى', notFound: 'لم يُعثر على هذا التطبيق.', backHome: 'الذهاب إلى الصفحة الرئيسية', loading: 'جارٍ تحميل الصورة',
    zoom: 'تكبير الصورة',
  },
};

const APPS = [
  {
    id: 'roster', glyph: 'roster', status: 'stable', name: 'Rouster Maker',
    en: {
      tag: 'A tool for creating staff rosters across the Authority.',
      features: ['Create a full monthly roster and assign every shift in a few steps.', 'Working hours are counted automatically, with an alert when an employee exceeds the weekly limit.', 'See at a glance which days are not fully covered.', 'Print the roster with its signatures, or export it to PDF and Excel.'],
    },
    ar: {
      tag: 'أداة إنشاء جداول العاملين بالهيئة.',
      features: ['إنشاء جدول شهري كامل وتوزيع الورديات في خطوات قليلة.', 'حساب ساعات العمل تلقائيًا، مع تنبيه عند تجاوز أي موظف للحد الأسبوعي.', 'معرفة الأيام التي لا تكتمل فيها التغطية من نظرة واحدة.', 'طباعة الجدول بالتوقيعات، أو تصديره إلى PDF وExcel.'],
    },
    shots: [
      { src: 'roster-main', w: 1600, h: 702, en: 'The full month on one screen', ar: 'الشهر كاملًا في شاشة واحدة' },
      { src: 'roster-stats', w: 1094, h: 802, en: 'Statistics for each day and job category', ar: 'إحصائية لكل يوم وكل فئة وظيفية' },
      { src: 'roster-coverage', w: 1094, h: 594, en: 'Coverage and leave analysis', ar: 'تحليل التغطية والإجازات' },
    ],
    files: [
      { en: 'Windows installer', ar: 'نسخة ويندوز', kind: 'win', url: LINKS.rosterFiles + 'EHA_Rouster_Maker_Setup.exe', mb: 105 },
      { en: 'Android app', ar: 'نسخة أندرويد', kind: 'apk', url: LINKS.rosterFiles + 'EHA_Rouster_Maker.apk', mb: 11 },
      { en: 'iPhone', ar: 'آيفون', kind: 'ios', url: LINKS.rosterWeb },
    ],
    web: LINKS.rosterWeb,
  },
  {
    id: 'lab', glyph: 'lab', status: 'stable', version: '2.2.0', name: 'Laboratory Bills Calculator',
    en: {
      tag: 'Turns the laboratory report into priced invoices, ready to print.',
      features: ['Open the laboratory report and the app reads every patient and every test.', 'Prices are applied from the insurance list or the cash list.', 'One separate invoice for each patient, by day or by period.', 'Print all invoices, only selected patients or a whole department, or save them as PDF or Word.'],
    },
    ar: {
      tag: 'يحوّل تقرير المعمل إلى فواتير مسعّرة جاهزة للطباعة.',
      features: ['افتح تقرير المعمل، فيقرأ التطبيق جميع المرضى وجميع التحاليل.', 'تُطبَّق الأسعار من لائحة المنتفعين أو من لائحة غير المنتفعين.', 'فاتورة مستقلة لكل مريض، لكل يوم أو عن الفترة كاملة.', 'طباعة جميع الفواتير أو مرضى محددين أو قسم كامل، أو حفظها بصيغة PDF أو Word.'],
    },
    shots: [
      { src: 'lab-main', w: 1600, h: 827, en: 'From report to invoice in four steps', ar: 'من التقرير إلى الفاتورة في أربع خطوات' },
      { src: 'lab-print', w: 1550, h: 894, en: 'Preview the invoice before printing', ar: 'معاينة الفاتورة قبل الطباعة' },
      { src: 'lab-prices', w: 1475, h: 854, en: 'Every test with its price, open to editing', ar: 'كل تحليل بسعره مع إمكانية التعديل' },
    ],
    files: [
      { en: 'Windows installer', ar: 'نسخة ويندوز', kind: 'win', url: LINKS.labFiles + 'EHA_Laboratory_Bills_Setup.exe', mb: 145 },
      { en: 'Portable version', ar: 'نسخة محمولة', kind: 'win', url: LINKS.labFiles + 'EHA_Laboratory_Bills_Portable.exe', mb: 125 },
    ],
  },
  {
    id: 'pharmacy', glyph: 'pharmacy', status: 'soon', name: 'Pharmacy Manager',
    en: {
      tag: 'Medicine dispensing and pharmacy bills.',
      steps: [['Record', 'Dispensed medicines are recorded for each patient.'], ['Price', 'Each item is priced and added to the patient’s bill.'], ['Print', 'The bill is ready to print, by department and period.']],
    },
    ar: {
      tag: 'صرف الأدوية وفواتير الصيدلية.',
      steps: [['التسجيل', 'تُسجَّل الأدوية المنصرفة لكل مريض.'], ['التسعير', 'يُسعَّر كل صنف ويُضاف إلى فاتورة المريض.'], ['الطباعة', 'تصبح الفاتورة جاهزة للطباعة حسب القسم والفترة.']],
    },
    shots: [{ src: 'pharmacy-bill', w: 1400, h: 1122, en: 'Medicines dispensed to one patient, priced and totalled', ar: 'الأدوية المنصرفة لمريض واحد بأسعارها وإجماليها' }],
  },
  {
    id: 'automation', glyph: 'auto', status: 'soon', name: 'RCM Automation',
    en: {
      tag: 'Collects patient reports in one batch.',
      steps: [['Choose', 'Select the patients and the period.'], ['Collect', 'The reports are gathered without opening them one by one.'], ['Organise', 'The files are named and arranged, ready for review.']],
    },
    ar: {
      tag: 'يجمع تقارير المرضى دفعة واحدة.',
      steps: [['الاختيار', 'تُحدَّد أسماء المرضى والفترة المطلوبة.'], ['التجميع', 'تُجمع التقارير دون فتحها واحدًا تلو الآخر.'], ['الترتيب', 'تُسمَّى الملفات وتُرتَّب لتكون جاهزة للمراجعة.']],
    },
  },
  {
    id: 'medsupply', glyph: 'supply', status: 'dev', name: 'MedSupply Manager',
    en: {
      tag: 'Records the medical supplies used by each patient and prepares a separate priced invoice for each one.',
      steps: [['Record and dispense', 'Record the supplies dispensed to each patient and those used in the case.'], ['Invoice', 'Prepare a separate priced dispensing invoice for every patient.'], ['Count and report', 'Review consumption statistics, the monthly stock count and a detailed report for each case.']],
    },
    ar: {
      tag: 'يسجّل المستلزمات الطبية المستهلكة لكل مريض، ويُعدّ فاتورة صرف مسعّرة لكل مريض على حدة.',
      steps: [['التسجيل والصرف', 'تُسجَّل المستلزمات الطبية المنصرفة لكل مريض والمستهلكة في كل حالة.'], ['الفاتورة', 'تُعَدّ فاتورة صرف مسعّرة لكل مريض على حدة.'], ['الجرد والتقارير', 'إحصاء للمستهلَك، وجرد شهري، وتقرير مفصّل بمستهلكات كل حالة.']],
    },
  },
  {
    id: 'rcm', glyph: 'rcm', status: 'dev', name: 'RCM Manager',
    en: {
      tag: 'Follows each claim from invoice to settlement.',
      steps: [['Register', 'Claims are registered with their invoices.'], ['Follow', 'The status of each claim is clear at every stage.'], ['Settle', 'Settled and outstanding amounts are shown in one report.']],
    },
    ar: {
      tag: 'يتابع كل مطالبة من الفاتورة حتى التسوية.',
      steps: [['التسجيل', 'تُسجَّل المطالبات مع فواتيرها.'], ['المتابعة', 'تظهر حالة كل مطالبة بوضوح في كل مرحلة.'], ['التسوية', 'تُعرض المبالغ المسوّاة والمتبقية في تقرير واحد.']],
    },
  },
];

if (typeof module !== 'undefined') module.exports = { T, APPS, STATUS, LINKS };
