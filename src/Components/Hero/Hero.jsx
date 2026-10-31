import "../../General.css";
import "./Hero.css";
import desktopImg from "../../assets/HeroDesktop.png";
import mobileImg from "../../assets/HeroMobile.png";
import nextArrow from '../../assets/next-white.png'

export function Hero() {
    return (
        <section className="relative h-65 overflow-hidden md:h-137.5 rounded-2xl mb-8">
            <img
                src={desktopImg}
                alt="Our latest collection"
                className="absolute inset-0 hidden h-full w-full object-cover md:block"
            />
            <img
                src={mobileImg}
                alt="Our latest collection"
                className="absolute inset-0 h-full w-full object-cover md:hidden"
            />
            <div className="relative z-10 flex h-full flex-col justify-center px-6 md:px-12">
                <h1 className="text-3xl text-black md:text-5xl font-titr">
                    استایل دیزاینر
                </h1>
                <p className="mt-4 text-black font-nazanin text-sm sm:text-center max-w-48 md:max-w-md md:text-xl">
                    با قدرت هوش مصنوعی, استایل رویایی خود را بسازید
                </p>
                <p className="hidden text-black font-nazanin text-xs mt-2 md:block"> !ست های ترند,پبشنهاد های هوشمند و تجربه خرید آسان همه در یک جا</p>
                <button className="mt-6 bg-black px-6 py-3 text-white flex w-fit items-center justify-between gap-2 rounded-4xl">
                    <p className="text-xs font-nazanin">شروع کنید</p>
                    <img src={nextArrow} alt="" className="w-5 h-5" />
                </button>
            </div>
        </section>
    );
}
