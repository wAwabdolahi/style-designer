import { useState } from "react";
import { Link } from "react-router";
import "../General.css";
import setpic from "../assets/images/trends/trend5.png";
import hangerIconWhite from "../assets/icons/nav/hanger-white.png";
import nextIcon from "../assets/icons/arrows/next-brown.png";
import nextIconWhite from "../assets/icons/arrows/next-white.png";
import shoppingBagIcon from "../assets/icons/shop/shopping-bag.png";
import chevronIcon from "../assets/icons/arrows/chevron-black.png";
import coat from "../assets/images/items/coat.png";
import shirt from "../assets/images/items/shirt.png";
import belt from "../assets/images/items/belt.png";
import pants from "../assets/images/items/pants.png";
import shoe from "../assets/images/items/shoe.png";
import watch from "../assets/images/items/watch.png";
const outfitItems = [
    { id: 1, name: "ست کامل", image: setpic },
    { id: 2, name: "کت تک", image: coat },
    { id: 3, name: "پیراهن", image: shirt },
    { id: 4, name: "کمربند", image: belt },
    { id: 5, name: "شلوار کتان", image: pants },
    { id: 6, name: "کفش لوفر", image: shoe },
    { id: 7, name: "ساعت مچی", image: watch },
];

export function OutfitDetail() {
    const [isFavorite, setIsFavorite] = useState(false);
    return (
        <main
            dir="rtl"
            className="grid grid-cols-1 md:grid-cols-[0.85fr_1fr_0.85fr] md:grid-rows-[395px] md:[direction:ltr] gap-5 md:gap-6 px-4 py-12 md:px-12 bg-cream-light"
        >
            <div className="relative w-full overflow-hidden rounded-xl border border-brown bg-cream md:h-full md:max-w-85 md:justify-self-center">
                <img
                    src={setpic}
                    alt="Outfit"
                    className="block h-auto w-full md:h-full object-contain"
                />
                <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/60 flex items-center justify-center hover:bg-white/90 transition"
                    aria-label="Add to favorites"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="w-6 h-6"
                        fill={isFavorite ? "#8B5E3C" : "none"}
                        stroke={isFavorite ? "#8B5E3C" : "#666666"}
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                    </svg>
                </button>
            </div>
            <div
                dir="rtl"
                className="flex flex-col gap-3 min-w-0 md:h-98.75">
                <h2 className="font-inter font-bold text-xl">
                    استایل اسمارت کژوال مردانه
                </h2>
                <p className="font-inter text-ashen text-sm">
                    ست کلاسیک مدرن مردانه؛ تلفیق بی‌نظیر بلیزر سرمه‌ای و اکسسوری‌های چرمی لوکس.
                </p>
                <p className="font-nazanin text-ashen text-sm leading-relaxed">
                    این استایل و ترکیب هوشمندانه، انتخاب ایده‌آل مردانی است که می‌خواهند در قرارهای رسمی، محیط‌های کاری مدرن و دورهمی‌های نیمه‌رسمی، استایلی آراسته، مطمئن و متمایز داشته باشند. بلیزر سرمه‌ای خوش‌دوخت در ترکیب با پیراهن سفید کلاسیک و شلوار کتان کرم، تعادل بی‌نظیری میان راحتی و رسمی بودن ایجاد می‌کند. تکمیل‌کننده این ست، کمربند و کفش لوفر چرمی قهوه‌ای‌رنگ با جزئیات دقیق هستند که هماهنگی رنگی فوق‌العاده‌ای به ظاهر شما می‌بخشند. با «استایل دیزاینر»، این ست کامل را می‌توانید با یک کلیک و در دو نسخه اقتصادی یا پرمیوم متناسب با سلیقه و بودجه خود تهیه کنید.
                </p>
                <ul className="flex flex-wrap gap-2 text-xs">
                    <li className="text-brown bg-cream p-2 px-3 rounded-xl">
                        روزمره
                    </li>
                    <li className="text-brown bg-cream p-2 px-3 rounded-xl">
                        بهار
                    </li>
                    <li className="text-brown bg-cream p-2 px-3 rounded-xl">
                        پاییز
                    </li>
                    <li className="text-brown bg-cream p-2 px-3 rounded-xl">
                        کاری
                    </li>
                </ul>
                <button className="flex w-full bg-brown justify-center items-center rounded-xl gap-2 py-3 text-white hover:cursor-pointer font-inter text-sm mt-auto">
                    <img
                        src={hangerIconWhite}
                        className="h-7 w-7"
                        alt=""
                    />
                    پوشیدن مجازی استایل
                    <img
                        src={nextIconWhite}
                        className="scale-x-[-1] h-7 w-7"
                        alt=""
                    />
                </button>

                <Link
                    to="/shop"
                    className="flex w-full border border-brown justify-center items-center rounded-xl gap-2 py-3 text-brown hover:cursor-pointer font-inter text-sm"
                >
                    <img
                        src={shoppingBagIcon}
                        className="h-7 w-7"
                        alt=""
                    />
                    خرید استایل
                    <img
                        src={nextIcon}
                        className="scale-x-[-1] h-7 w-7"
                        alt=""
                    />
                </Link>
            </div>
            <div
                dir="rtl"
                className="flex flex-col rounded-xl border border-brown p-3 font-inter bg-cream gap-2 md:h-98.75 overflow-y-auto min-w-0 scrollbar-none [&::-webkit-scrollbar]:hidden">
                <h2 className="text-brown font-cookie text-xl mb-1 shrink-0">
                    اقلام این استایل
                </h2>
                {outfitItems.map((item) => (
                    <div
                        key={item.id}
                        className="flex justify-between items-center p-1.5 bg-cream-light rounded-xl min-h-16 shrink-0 hover:cursor-pointer"
                    >
                        <div className="flex items-center min-w-0">
                            <img
                                src={chevronIcon}
                                alt=""
                                className="h-4 w-4 scale-x-[-1] shrink-0"
                            />
                            <p className="font-inter text-sm">
                                {item.name}
                            </p>
                        </div>
                        <div className="w-12 h-14 rounded-lg overflow-hidden flex items-center justify-center shrink-0 bg-[#e9e5dc]">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </main >
    );
}