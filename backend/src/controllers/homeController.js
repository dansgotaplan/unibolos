import Store from "../models/Store.js";
import Item from "../models/Item.js";

export async function getAllStoresAndItems(req, res) {
    try {
        const stores = await Store.find();
        const items = await Item.find().populate("store");
        res.status(200).json({ stores, items });
    } catch (error) {
        console.error("Failed getAllStoresAndItems function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}
