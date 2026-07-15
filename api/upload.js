import { nanoid } from "nanoid";
import FormData from "form-data";
import { save } from "./db.js";

export const config = {
    api: {
        bodyParser: false
    }
};

async function buffer(req) {
    return new Promise((resolve, reject) => {
        const arr = [];

        req.on("data", c => arr.push(c));

        req.on("end", () => {
            resolve(Buffer.concat(arr));
        });

        req.on("error", reject);
    });
}

export default async function handler(req, res) {

    if (req.method !== "POST")
        return res.status(405).json({
            success: false
        });

    try {

        const body = await buffer(req);

        const r = await fetch("https://cdn.zass.in/upload", {
            method: "POST",
            headers: {
                "content-type": req.headers["content-type"]
            },
            body
        });

        const json = await r.json();

        if (!json.success)
            throw new Error("Upload gagal");

        const id = nanoid(8);

        save(id, json.url);

        res.json({
            success: true,
            url: `${req.headers.origin}/file/${id}`,
            fileName: json.fileName,
            size: json.size
        });

    } catch (e) {

        res.status(500).json({
            success: false,
            message: e.message
        });

    }

}
