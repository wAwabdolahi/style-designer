import trend1 from "../assets/trend1.png";
import trend2 from "../assets/trend2.png";
import trend3 from "../assets/trend3.png";
import trend4 from "../assets/trend4.png";
import trend5 from "../assets/trend5.png";

const baseProducts = [
    { id: 1, name: "استایل اسپرت کژوال مردانه", category: "مردانه", occasion: "روزمره", season: "بهار", fit: "معمولی", image: trend1 },
    { id: 2, name: "استایل الگانـت پاییزه با بارانی زنانه", category: "زنانه", occasion: "رسمی", season: "پاییز", fit: "آزاد", image: trend2 },
    { id: 3, name: "استایل استریت‌ویر / خیابانی مردانه", category: "مردانه", occasion: "اسپرت", season: "زمستان", fit: "آزاد", image: trend3 },
    { id: 4, name: "استایل مینیمال لینن و ساحلی زنانه", category: "زنانه", occasion: "روزمره", season: "تابستان", fit: "آزاد", image: trend4 },
    { id: 5, name: "استایل فرمال و تاکسیدو کلاسیک مردانه", category: "مردانه", occasion: "رسمی", season: "زمستان", fit: "معمولی", image: trend5 },
];

// Repeats the 5 items 6 times just to test pagination. Replace with real data later.
export const products = Array.from({ length: 6 }, (_, group) =>
    baseProducts.map((product) => ({
        ...product,
        id: product.id + group * baseProducts.length,
        subtitle: `${product.category} | ${product.occasion}`,
    }))
).flat();

// field = which key on the product this filter compares against.
// className is optional: "md:hidden" = only shown on mobile.
export const styleFilters = [
    { name: "gender", title: "جنسیت", field: "category", options: ["مردانه", "زنانه"] },
    { name: "season", title: "فصل", field: "season", options: ["بهار", "تابستان", "پاییز", "زمستان"] },
    { name: "occasion", title: "مناسبت", field: "occasion", options: ["روزمره", "رسمی", "مهمانی", "اسپرت"] },
    { name: "fit", title: "تناسب", field: "fit", options: ["آزاد", "معمولی", "جذب"], className: "md:hidden" },
];
