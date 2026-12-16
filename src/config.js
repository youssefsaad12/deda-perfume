// إعدادات البراند — عدّل هنا
export const CONFIG = {
  brand: 'DEDA Perfume',
  instagramHandle: 'dedaperfume',
  instagramUrl: 'https://www.instagram.com/dedaperfume',
  // حط رقم الواتساب بالكود الدولي من غير + أو أصفار، مثال: '201012345678'
  // لو سبته فاضي، الطلب هيتنسخ ويفتح الإنستجرام DM بدل الواتساب.
  whatsapp: '',
  currency: { ar: 'ج.م', en: 'EGP' },
  // شحن مجاني لما العميل ياخد العدد ده من الزجاجات أو أكتر (50 أو 100 مل)
  freeShippingQty: 3,
  giftWrapPrice: null, // سعر تغليف الهدية (null = مجاني / يتحدد لاحقًا)
  announcement: {
    ar: '✨ عرض لفترة محدودة: 50ml بـ 300 ج.م • 100ml بـ 500 ج.م • شحن مجاني عند شراء أي 3 زجاجات ✨',
    en: '✨ Limited time offer: 50ml for 300 EGP • 100ml for 500 EGP • Free shipping on any 3 bottles ✨',
  },
}

// مسار الموقع (بيتظبط لوحده على GitHub Pages)
export const BASE = import.meta.env.BASE_URL
