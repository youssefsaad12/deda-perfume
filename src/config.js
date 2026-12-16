// إعدادات البراند — عدّل هنا
export const CONFIG = {
  brand: 'DEDA Perfume',
  instagramHandle: 'dedaperfume',
  instagramUrl: 'https://www.instagram.com/dedaperfume',
  // حط رقم الواتساب بالكود الدولي من غير + أو أصفار، مثال: '201012345678'
  // لو سبته فاضي، الطلب هيتنسخ ويفتح الإنستجرام DM بدل الواتساب.
  whatsapp: '',
  currency: { ar: 'ج.م', en: 'EGP' },
  giftWrapPrice: null, // سعر تغليف الهدية (null = مجاني / يتحدد لاحقًا)
  announcement: {
    ar: '✨ خصم 10% لفترة محدودة • التوصيل لكل محافظات مصر ✨',
    en: '✨ 10% off for a limited time • Delivery all over Egypt ✨',
  },
}

// مسار الموقع (بيتظبط لوحده على GitHub Pages)
export const BASE = import.meta.env.BASE_URL
