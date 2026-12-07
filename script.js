// Blue Hour Divers - bilingual page, plain JavaScript.
// The language toggle swaps every [data-i18n] string and flips the page
// between LTR and RTL. The choice is remembered in localStorage.

const AR = {
  brand: 'بلو هور دايفرز',
  navTrips: 'الرحلات',
  navPrices: 'الأسعار',
  navBook: 'احجز',
  kicker: 'دهب، جنوب سيناء',
  heroTitle: 'اتعلم الغوص في مكان بيبدأ فيه الشعاب من الشط.',
  heroLede: 'مجموعات صغيرة، مدربين صبورين، ونفس مواقع الغوص اللي المراكب الكبيرة بتعديها بسرعة. الكورسات بالعربي والإنجليزي.',
  ctaPrimary: 'احجز تجربة غوص',
  ctaSecondary: 'شوف الأسعار',
  fact1n: '٣',
  fact1: 'غواصين لكل مدرب',
  fact2n: '+٢٠',
  fact2: 'سنة على الساحل ده',
  fact3n: '٢',
  fact3: 'لغتين، نفس الكورس',
  badge: 'أقرب رحلة',
  boatTime: 'بكرة، ٨:٣٠ الصبح',
  boatSub: 'شعاب الفنار، غطستين، والعودة ٣ العصر.',
  check1: 'العدة مشمولة',
  check2: 'صور من الغطسة',
  check3: 'مش محتاج خبرة',
  tripsTitle: 'تلات طرق تنزل بيها الماية',
  trip1Title: 'تجربة غوص',
  trip1Body: 'صبح واحد، غطسة واحدة، والمدرب ماسك إيدك طول الطريق. أرخص طريقة تعرف بيها إذا كان ده مناسب ليك.',
  trip1Tag: 'نص يوم',
  trip2Title: 'كورس الأوبن ووتر',
  trip2Body: 'أربع أيام، أربع غطسات في البحر المفتوح، ونظري بالليل. تطلع برخصة تنفعك في أي مكان في العالم.',
  trip2Tag: 'أربع أيام',
  trip3Title: 'غطسات شعاب مع مرشد',
  trip3Body: 'لو معاك رخصة؟ تعالى مع مركب الصبح ووريك الكانيون والبلو هول والمواقع الهادية اللي بينهم.',
  trip3Tag: 'للغطسة',
  pricesTitle: 'أسعار من غير مفاجآت',
  colItem: 'إيه',
  colTime: 'المدة',
  colPrice: 'السعر',
  row1a: 'تجربة غوص',
  row1b: 'نص يوم',
  row2a: 'كورس الأوبن ووتر',
  row2b: 'أربع أيام',
  row3a: 'غطسة مع مرشد لصاحب رخصة',
  row3b: 'غطسة واحدة',
  row4a: 'تأجير عدة',
  row4b: 'في اليوم',
  priceNote: 'الأسعار للفرد. العدة والتأمين داخلين في سعر الكورس.',
  bookTitle: 'احجز مكانك',
  fName: 'اسمك',
  fPhone: 'تليفون أو واتساب',
  fDate: 'التاريخ',
  fTrip: 'أي رحلة',
  submit: 'ابعت الطلب',
  done: 'وصلنا. هنتواصل معاك على واتساب في خلال ساعات.',
  foot: 'بلو هور دايفرز، دهب. صفحة تجريبية من أعمال معرض أعمالي.'
};

const EN = {};
document.querySelectorAll('[data-i18n]').forEach(node => {
  const key = node.getAttribute('data-i18n');
  if (!(key in EN)) EN[key] = node.textContent;
});

const STORE = 'blue-hour-lang';
const langBtn = document.getElementById('lang');
const form = document.getElementById('form');
const error = document.getElementById('error');
const done = document.getElementById('done');

let lang = 'en';
try {
  const saved = localStorage.getItem(STORE);
  if (saved === 'ar' || saved === 'en') lang = saved;
} catch (err) {
  // Storage blocked; English is the default for this visit.
}

function apply(next) {
  lang = next;
  const dict = next === 'ar' ? AR : EN;
  document.querySelectorAll('[data-i18n]').forEach(node => {
    const key = node.getAttribute('data-i18n');
    if (dict[key] !== undefined) node.textContent = dict[key];
  });
  document.documentElement.lang = next;
  document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('ar', next === 'ar');
  langBtn.textContent = next === 'ar' ? 'English' : 'العربية';
  langBtn.setAttribute('aria-label', next === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  document.title = next === 'ar' ? 'بلو هور دايفرز - دهب' : 'Blue Hour Divers - Dahab';
  try { localStorage.setItem(STORE, next); } catch (err) {}
  if (!done.hidden) error.textContent = '';
}

langBtn.addEventListener('click', () => apply(lang === 'ar' ? 'en' : 'ar'));

// Do not let people pick a day in the past.
const dateInput = document.getElementById('date');
const today = new Date();
const iso = today.toISOString().slice(0, 10);
dateInput.min = iso;

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const date = dateInput.value;

  const messages = lang === 'ar'
    ? { name: 'اكتب اسمك.', phone: 'اكتب رقم تليفون صحيح.', date: 'اختار تاريخ.' }
    : { name: 'Write your name.', phone: 'Enter a phone number we can reach.', date: 'Pick a date.' };

  if (!name) {
    error.textContent = messages.name;
    document.getElementById('name').focus();
    return;
  }
  if (phone.replace(/[^0-9]/g, '').length < 8) {
    error.textContent = messages.phone;
    document.getElementById('phone').focus();
    return;
  }
  if (!date) {
    error.textContent = messages.date;
    dateInput.focus();
    return;
  }

  error.textContent = '';
  done.hidden = false;
  form.reset();
  dateInput.min = iso;
});

apply(lang);
