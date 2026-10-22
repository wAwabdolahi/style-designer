import "../../General.css"
import "./QuickButtons.css"
import aiIcon from "../../assets/ai.png"
import childIcon from "../../assets/children.png"
import fireIcon from "../../assets/fire.png"
import tShirtIcon from "../../assets/t-shirt.png"
export function QuickButtons() {
    return (
        <div className="MainContainer">
            <div className="card-layOut bg-cream">
                <img src={aiIcon} alt="" className="icons" />
                <h4 className="font-nazanin titr">پیشنهاد هوشمند</h4>
                <p className="font-inter text-ashen subtitle">بر اساس عکس با سلیقه شما</p>
            </div>
            <div className="card-layOut bg-cream">
                <img src={tShirtIcon} alt="" className="icons" />
                <h4 className="font-nazanin titr">ساخت استایل</h4>
                <p className="font-inter text-ashen subtitle">ترکیب لباس ها به دلخواه</p>
            </div>            
            <div className="card-layOut bg-cream">
                <img src={fireIcon} alt="" className="icons" />
                <h4 className="font-nazanin titr">استایل ترند</h4>
                <p className="font-inter text-ashen subtitle">از استایل های آماده ما ایده بگیرید</p>
            </div>            
            <div className="card-layOut bg-cream">
                <img src={childIcon} alt="" className="icons" />
                <h4 className="font-nazanin titr">استایل بچگانه</h4>
                <p className="font-inter text-ashen subtitle">ترند لباس های بچگانه</p>
            </div>
        </div>
    );
}