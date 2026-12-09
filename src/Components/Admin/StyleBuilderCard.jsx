import { useState } from "react";
import { buildStyleFromPhoto, sendStyle } from "../../api/adminApi";
import { ImageBox } from "./ImageBox";
import { icons } from "../../assets/icons";
import { useImagePicker } from "./useImagePicker";
import "./Admin.css";

// Upload a photo -> "درخواست ساخت" asks the AI for a full style -> the picture appears -> send or delete.
export function StyleBuilderCard() {
    const [source, setSource] = useState(null); // the uploaded photo
    const [result, setResult] = useState(null); // the style the AI made
    const [building, setBuilding] = useState(false);
    const [sending, setSending] = useState(false);
    const [message, setMessage] = useState("");

    const picker = useImagePicker(source, (photo) => {
        setSource(photo);
        setResult(null);
        setMessage("");
    });

    const clear = () => {
        if (source) URL.revokeObjectURL(source.url);
        if (result) URL.revokeObjectURL(result.url);
        setSource(null);
        setResult(null);
    };

    const handleBuild = async () => {
        setBuilding(true);
        setResult(await buildStyleFromPhoto(source.file)); // TODO: real AI
        setBuilding(false);
    };

    const handleSend = async () => {
        setSending(true);
        await sendStyle(result); // TODO: real request
        setSending(false);
        clear();
        setMessage("استایل با موفقیت ارسال شد.");
    };

    return (
        <section className="admin-card mx-auto w-full max-w-2xl">
            <h2 className="admin-card-title">
                <img src={icons.gallery} alt="" className="h-8 w-8" />
                ساخت یک استایل کامل
            </h2>

            <div className="mt-5 flex flex-col gap-5 md:flex-row">
                <div className="flex min-w-0 flex-1 flex-col gap-4">
                    <div className="upload-panel">
                        <button type="button" onClick={picker.open} aria-label="انتخاب عکس">
                            <img src={icons.cloudUpload} alt="" className="h-12 w-12" />
                        </button>
                        <span>{source ? source.file.name : "برای انتخاب عکس روی آیکون بزنید"}</span>
                        <button type="button" className="admin-btn-dark !w-auto !px-6 !py-2 !text-xs" disabled={!source || building} onClick={handleBuild}>
                            {building ? "در حال ساخت..." : "درخواست ساخت"}
                        </button>
                        {picker.error && <span className="text-red-600">{picker.error}</span>}
                        <input ref={picker.inputRef} type="file" accept="image/*" hidden onChange={picker.handlePick} />
                    </div>

                    <button type="button" className="admin-btn-dark" disabled={!result || sending} onClick={handleSend}>
                        {sending ? "در حال ارسال..." : "ارسال استایل"}
                    </button>
                    <button type="button" className="admin-btn-outline" disabled={!source && !result} onClick={clear}>
                        حذف استایل
                    </button>
                    {message && <p role="status" className="admin-status">{message}</p>}
                </div>

                <div className="image-slot">
                    <ImageBox photo={result} icon={icons.imageSparkle} label="عکس خالی ست" />
                </div>
            </div>
        </section>
    );
}
