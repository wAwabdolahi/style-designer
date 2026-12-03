import { useRef } from "react";
import { icons } from "./icons";
import "./SmartSuggest.css";


export function PhotoUpload({ photo, onChange }) {
    const galleryRef = useRef(null);
    const cameraRef = useRef(null);

    const handlePick = (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (photo) URL.revokeObjectURL(photo.url);
        onChange({ file, url: URL.createObjectURL(file) });
        event.target.value = "";
    };

    return (
        <div className="upload-zone">
            <p className="upload-text">
                با استفاده از یکی از گزینه های زیر عکس خود را ارسال کنید.
            </p>

            <button
                type="button"
                className="upload-box"
                onClick={() => galleryRef.current.click()}
                aria-label="افزودن عکس"
            >
                {photo ? (
                    <img src={photo.url} alt="عکس انتخاب‌شده" className="h-full w-full object-cover" />
                ) : (
                    <>
                        <img src={icons.imagePlus} alt="" className="h-10 w-10" />
                        عکس خود را اضافه کنید
                    </>
                )}
            </button>
            <div className="source-buttons">
                <button type="button" className="source-btn" onClick={() => galleryRef.current.click()}>
                    <img src={icons.gallery} alt="" className="h-5 w-5" />
                    آپلود از گالری
                </button>
                <button type="button" className="source-btn" onClick={() => cameraRef.current.click()}>
                    <img src={icons.camera} alt="" className="h-5 w-5" />
                    گرفتن عکس با دوربین
                </button>
            </div>
            <input ref={galleryRef} type="file" accept="image/*" hidden onChange={handlePick} />
            <input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden onChange={handlePick} />
        </div>
    );
}
