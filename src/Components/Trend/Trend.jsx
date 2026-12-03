import { useEffect, useRef, useState } from "react";
import "../../General.css";

const cards = [
  { id: 1, title: "استایل فرمال و تاکسیدو کلاسیک مردانه", tags: ["بهارفصل", "رسمی", "کاری"], img: "../../src/assets/trend1.png" },
  { id: 2, title: "استایل مینیمال لتین و ساحلی زنانه", tags: ["تابستان", "بهار", "روزمره"], img: "../../src/assets/trend2.png" },
  { id: 3, title: "استایل استریت‌ور / خیابانی مردانه", tags: ["پاییز", "دانشگاه", "جدید", "روزمره"], img: "../../src/assets/trend3.png" },
  { id: 4, title: "استایل الگانت پاییزه با ترنچ‌ کت زنانه", tags: ["قرار", "کاری", "پاییز"], img: "../../src/assets/trend4.png" },
  { id: 5, title: "استایل اسمارت کژوال مردانه", tags: ["بهار", "پاییز", "روزمره", "کاری"], img: "../../src/assets/trend5.png" },
];

function HeartIcon({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 md:h-3 md:w-3"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.7 1.1 5.6 3 1.9-1.9 3.6-3 5.6-3C21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 md:h-4 md:w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

export function Trend() {
  const [active, setActive] = useState(0);
  const [liked, setLiked] = useState([]);
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    const items = slider.querySelectorAll("[data-index]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number(entry.target.dataset.index));
          }
        });
      },
      { root: slider, threshold: 0.6 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function toggleLike(id) {
    setLiked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <section dir="rtl" className="px-4 py-6 md:px-12 md:w-[95%] md:m-auto">
      <div className="md:border-y md:border-gray-200 md:py-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-titr text-2xl md:text-xl">ست های ترند روز</h2>
          <a
            href="#"
            className="flex items-center gap-1 font-nazanin text-base text-ashen md:text-xs"
          >
            مشاهده همه
            <ArrowIcon />
          </a>
        </div>
        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-none md:grid md:grid-cols-5 md:gap-3 md:overflow-visible md:pb-0"
        >
          {cards.map((card, i) => (
            <article
              key={card.id}
              data-index={i}
              className="w-52 shrink-0 snap-start rounded-3xl bg-cream p-3 md:w-auto md:rounded-xl md:p-2"
            >
              <div className="relative">
                <img
                  src={card.img}
                  alt={card.title}
                  className="h-auto w-full rounded-4xl md:rounded-lg"
                />
                <button
                  type="button"
                  aria-label="افزودن به مورد علاقه"
                  onClick={() => toggleLike(card.id)}
                  className={`absolute left-2 top-2 flex h-10 w-10 items-center justify-center rounded-full hover:cursor-pointer md:h-5 md:w-5 ${liked.includes(card.id) ? "text-red-500" : "text-ashen"
                    }`}
                >
                  <HeartIcon filled={liked.includes(card.id)} />
                </button>
              </div>
              <h3 className="mt-2 truncate font-inter text-sm font-bold md:text-[14px]">
                {card.title}
              </h3>
              <p className="mt-1 flex gap-2 font-inteer text-sm text-ashen md:gap-1 md:text-[10px]">
                {card.tags.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-3 flex justify-center gap-3 md:hidden">
          {cards.map((card, i) => (
            <button
              key={card.id}
              aria-label={`کارت ${i + 1}`}
              onClick={() =>
                sliderRef.current.children[i].scrollIntoView({
                  behavior: "smooth",
                  inline: "start",
                  block: "nearest",
                })
              }
              className={`h-2.5 w-2.5 rounded-full ${i === active ? "bg-ashen" : "bg-gray-300"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
