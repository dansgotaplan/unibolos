import Store from "../models/Store.js";
import Item from "../models/Item.js";

export async function getAllStores(req, res) {
    try {
        const stores = await Store.find();
        res.status(200).json(stores);
    } catch (error) {
        console.error("Failed getAllStores function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function getStoreById(req, res) {
    try {
        const { id } = req.params;
        const store = await Store.findById(id);
        
        if (!store) {
            return res.status(404).json({ message: "Store not found." });
        }

        const items = await Item.find({ store: id });
        
        res.status(200).json({
            store,
            items
        });
    } catch (error) {
        console.error("Failed getStoreById function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}
