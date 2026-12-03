import { useState } from "react";
import { useNavigate } from "react-router";
import { icons } from "../Components/Auth/icons";
import { useField } from "../Components/Auth/useField";
import { validateName } from "../Components/Auth/validators";
import { AccountInfoCard } from "../Components/Profile/AccountInfoCard";
import { BodyMeasurements, emptyBody, getBodyErrors } from "../Components/Profile/BodyMeasurements";
import { SmartPhotoCard } from "../Components/Profile/SmartPhotoCard";
import "../Components/Auth/Auth.css";

export function Profile() {
    const navigate = useNavigate();
    const [avatar, setAvatar] = useState(null);
    const [fullPhoto, setFullPhoto] = useState(null);
    const [body, setBody] = useState(emptyBody);
    const [submitted, setSubmitted] = useState(false);
    const name = useField({ validate: validateName });

    // TODO: load the real user from the backend (name, phone, photos, measurements)
    const phone = "";

    const updateBody = (key, value) => setBody((current) => ({ ...current, [key]: value }));

    const handleSave = () => {
        setSubmitted(true);
        name.touch();
        if (!name.isValid || Object.keys(getBodyErrors(body)).length > 0) return;

        // TODO: send name.value, avatar?.file, fullPhoto?.file and body to the backend
        console.log({ name: name.value, avatar, fullPhoto, body });
    };

    const handleLogout = () => {
        // TODO: clear the session / token
        navigate("/login");
    };

    return (
        <main dir="rtl" className="profile-page">
            <header className="text-center">
                <h1 className="font-titr text-xl text-dark-brown md:text-3xl">پروفایل و اطلاعات شخصی</h1>
                <p className="mt-2 font-inter text-xs text-ashen">
                    اطلاعات خود را تکمیل کنید تا تجربه شخصی تر و دقیق تری داشته باشید.
                </p>
            </header>

            <div className="profile-grid">
                <AccountInfoCard photo={avatar} onPhotoChange={setAvatar} nameField={name} phone={phone} onLogout={handleLogout} />
                <SmartPhotoCard photo={fullPhoto} onChange={setFullPhoto} />
            </div>

            <div className="mt-4">
                <BodyMeasurements body={body} onChange={updateBody} showErrors={submitted} />
            </div>

            <button type="button" onClick={handleSave} className="auth-btn-outline mx-auto mt-6 !w-auto gap-2 px-10">
                <img src={icons.save} alt="" className="h-5 w-5" />
                ذخیره اطلاعات
            </button>
        </main>
    );
}
