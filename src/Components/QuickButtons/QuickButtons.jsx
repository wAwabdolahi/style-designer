import "../../General.css"
import "./QuickButtons.css"
import aiIcon from "../../assets/ai.png"
import fireIcon from "../../assets/fire.png"
import tShirtIcon from "../../assets/t-shirt.png"
export function QuickButtons() {
    return (
        <div className="MainContainer">
            <div className="card-layOut bg-cream">
                <img src={aiIcon} alt="" className="icons" />
                <div className="flex flex-col items-end md:items-center">
                    <h4 className="font-nazanin titr font-bold">پیشنهاد هوشمند</h4>
                    <p className="font-inter text-ashen subtitle">بر اساس عکس با سلیقه شما</p>
                </div>
            </div>
            <div className="card-layOut bg-cream">
                <img src={tShirtIcon} alt="" className="icons" />
                <div className="flex flex-col items-end md:items-center gap-2">
                    <h4 className="font-nazanin titr font-bold">ساخت استایل</h4>
                    <p className="font-inter text-ashen subtitle">ترکیب لباس ها به دلخواه</p>
                </div>
            </div>
            <div className="card-layOut bg-cream">
                <img src={fireIcon} alt="" className="icons" />
                <div className="flex flex-col items-end md:items-center">
                    <h4 className="font-nazanin titr font-bold">استایل ترند</h4>
                    <p className="font-inter text-ashen subtitle">از استایل های آماده ما ایده بگیرید</p>
                </div>
            </div>
        </div>
    );
}