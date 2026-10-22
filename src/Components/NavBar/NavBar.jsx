import "../../General.css";
import "./NavBar.css";
import hangerIcon from "../../assets/hanger.png"
import lineIcon from "../../assets/line.png"
import searchIcon from "../../assets/search.png"
import profileIcon from "../../assets/user.png"
export function NavBar() {
    return (
        <div className="flex-center justify-between bg-cream-light px-4 py-2 md:px-8">
            <img src={lineIcon} alt="" className="imgIcons md:hidden" />
            <div className="hidden md:flex flex-center gap-5 md:gap-8">
                <img src={profileIcon} alt="" className="imgIcons hidden md:block" />
                <div className="hidden md:block border-r border-gray-500 h-6"></div>
                <div className="hidden relative md:flex items-center w-70 h-8  rounded-full border border-gray-400 shadow-md">
                    <img
                        src={searchIcon}
                        alt="Search"
                        className="absolute left-3 w-5 h-5"
                    />
                    <input
                        type="text"
                        placeholder="...جستجوی برند ها، آیتم ها و استایل ها"
                        className="w-full h-full rounded-full bg-transparent pl-12 pr-4 text-right text-xs outline-none placeholder:font-cookie"
                    />
                </div>
            </div>
            <div className="flex-center gap-2">
                <ul className="navbar-list flex-center flex-row-reverse gap-4 hidden md:flex hover:cursor-pointer mx-8 font-inter font-medium text-sm ">
                    <li className="bg-cream text-brown underline py-1 px-2 rounded-xl underline-cream decoration-brown">خانه</li>
                    <li>ترندها</li>
                    <li>مردانه</li>
                    <li>زنانه</li>
                    <li>مورد علاقه</li>
                    <li>درباره ما</li>
                </ul>
                <img src={hangerIcon} alt="" className="md:w-10 md:h-10 w-7 h-7" />
                <p className="font-cookie text-2xl md:text-3xl">Style Designer</p>
            </div>
            <img src={searchIcon} alt="" className="imgIcons md:hidden" />
        </div>
    );
}