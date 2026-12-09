
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// TODO: send the photo to the AI and return what it found in the picture
export async function analyzeItemPhoto(file) {
    console.log("TODO: send to the AI:", file.name);
    await wait(800);
    return {
        name: "کت بلیزر سرمه‌ای",
        category: "کت تک و بلیزر",
        seasons: ["بهار", "پاییز"],
        style: "اسمارت‌کژوال",
        material: "پشم و بافت",
        color: "سرمه‌ای",
    };
}

// TODO: POST the new product (fields + photo) to the backend
export async function addProduct(product) {
    console.log("TODO: send to the backend:", product);
    await wait(400);
}

// TODO: send the photo to the AI that builds a full style, return the picture of the style
export async function buildStyleFromPhoto(file) {
    await wait(1200);
    return { url: URL.createObjectURL(file) };
}

// TODO: publish the built style
export async function sendStyle(style) {
    console.log("TODO: publish the style:", style);
    await wait(400);
}
