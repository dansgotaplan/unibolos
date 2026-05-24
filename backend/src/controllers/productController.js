import Item from "../models/Item.js";
import Store from "../models/Store.js";

export async function getAllItems(req, res) {
    try {
        const items = await Item.find().populate("store");
        res.status(200).json(items);
    } catch (error) {
        console.error("Failed getAllItems function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function getItemById(req, res) {
    try {
        const { id } = req.params;
        const item = await Item.findById(id).populate("store");
        
        if (!item) {
            return res.status(404).json({ message: "Item not found." });
        }

        const store = await Store.findById(item.store._id);
        
        res.status(200).json({
            ...item.toObject(),
            storeName: store ? store.name : null
        });
    } catch (error) {
        console.error("Failed getItemById function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}
