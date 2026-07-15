import { get } from "../db.js";

export default async function handler(req, res) {

    const { id } = req.query;

    const url = get(id);

    if (!url)
        return res.status(404).send("Not Found");

    const r = await fetch(url);

    res.setHeader(
        "Content-Type",
        r.headers.get("content-type")
    );

    r.body.pipe(res);

}
