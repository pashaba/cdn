const db = new Map();

export function save(id, url) {
    db.set(id, url);
}

export function get(id) {
    return db.get(id);
}
