import linkdenIcon from "../../assets/linkedin.png";
import twitterIcon from "../../assets/twitter.png";
import instagramIcon from "../../assets/instagram.png";
import telegramIcon from "../../assets/telegram.png";
import "../../General.css";
import "./Footer.css";
export function Footer() {
    return (
        <footer className="bg-dark-brown rounded-t-4xl py-8 md:px-12">
            <div className="flex flex-col md:flex-row-reverse md:items-center md:justify-between md:gap-8">
                <div className="flex flex-col justify-center items-center gap-6 w-[90%] m-auto md:m-0 md:w-auto md:items-end md:gap-3">
                    <h1 className="text-cream text-4xl md:text-3xl font-felix">MIROD</h1>
                    <p className="text-silver text-center font-nazanin text-xl font-light font-nazanin md:text-right md:text-md">استایل فقط یک لباس نیست؛ <br /> یک سبک زندگیه.</p>
                    <div className="flex justify-around items-center w-full md:w-auto md:justify-end md:gap-3 md:mt-4">
                        <div className="bg-brown w-10 h-10 p-2 rounded-full border-cream border">
                            <img src={linkdenIcon} alt="" className="" />
                        </div>
                        <div className="bg-brown w-10 h-10 p-2 rounded-full border-cream border">
                            <img src={twitterIcon} alt="" className="" />
                        </div>
                        <div className="bg-brown w-10 h-10 p-2 rounded-full border-cream border">
                            <img src={instagramIcon} alt="" className="" />
                        </div>
                        <div className="bg-brown w-10 h-10 p-2 rounded-full border-cream border">
                            <img src={telegramIcon} alt="" className="" />
                        </div>
                    </div>
                </div>
                <div className="font-nazanin flex text-silver justify-around items-center my-4 md:my-0 md:flex-1 md:flex-row-reverse md:items-start md:justify-center md:gap-24">
                    <ul className="flex flex-col items-center text-silver gap-2 md:items-end md:gap-3 md:text-sm">
                        <li className="text-3xl md:text-xl md:text-cream md:mb-1">پشتیبانی</li>
                        <li>تماس با ما</li>
                        <li>سوالات متداول</li>
                        <li>قوانین و مقررات</li>
                        <li>حریم خصوصی</li>
                    </ul>
                    <ul className="flex flex-col items-center text-silver gap-2 md:items-end md:gap-3 md:text-sm">
                        <li className="text-3xl md:text-xl md:text-cream md:mb-1">لینک های سریع</li>
                        <li>خانه</li>
                        <li>ترند ها </li>
                        <li>ساخت استایل</li>
                        <li>درباره ما</li>
                    </ul>
                </div>

                <div className="flex flex-col items-end justify-center gap-2 w-[90%] m-auto md:m-0 md:w-auto md:justify-start md:gap-6">
                    <div className="text-silver flex flex-col items-end gap-2 text-end md:text-xs md:gap-6">
                        <h2 className="text-cream text-2xl md:text-xl">عضویت در خبرنامه </h2>
                        <p>برای دریافت جدید ترین اخبار، ایمیل خود را ثبت کنید.</p>
                    </div>
                    <div className="relative flex items-center w-70 h-8 rounded-full border border-gray-400 shadow-md font-nazanin self-center md:self-end md:w-60">
                        <button className="absolute left-1 h-6 bg-brown rounded-full text-cream px-4 ">عضویت</button>
                        <input
                            type="text"
                            placeholder="ایمیل شما"
                            className="w-full h-full rounded-full border border-brown pl-12 pr-4 text-right text-xs outline-none bg-cream placeholder:text-brown/50"
                        />
                    </div>
                </div>
            </div>
            <div className="border-t w-[90%] border-silver m-auto my-2 md:mt-6"></div>
            <p className="w-[95%] m-auto font-inter text-white text-sm text-center md:text-[10px]">Copyright © 2026 Watari Company. All rights reserved.</p>
        </footer>
    );
}
