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

export async function getStoreProfile(req, res) {
    try {
        const { id } = req.params;
        const store = await Store.findById(id);
        
        if (!store) {
            return res.status(404).json({ message: "Store not found." });
        }

        res.status(200).json(store);
    } catch (error) {
        console.error("Failed getStoreProfile function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function updateStore(req, res) {
    try {
        const { id } = req.params;
        const updates = req.body;

        const store = await Store.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
        
        if (!store) {
            return res.status(404).json({ message: "Store not found." });
        }

        res.status(200).json({ 
            message: "Store updated successfully.",
            store 
        });
    } catch (error) {
        console.error("Failed updateStore function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function deleteStore(req, res) {
    try {
        const { id } = req.params;
        
        const store = await Store.findByIdAndDelete(id);
        
        if (!store) {
            return res.status(404).json({ message: "Store not found." });
        }

        // Also delete all items associated with this store
        await Item.deleteMany({ store: id });

        res.status(200).json({ message: "Store and associated items deleted successfully." });
    } catch (error) {
        console.error("Failed deleteStore function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function searchStores(req, res) {
    try {
        const { q, location } = req.query;
        const filter = {};

        if (q) {
            filter.$or = [
                { name: { $regex: q, $options: "i" } },
                { description: { $regex: q, $options: "i" } }
            ];
        }

        if (location) {
            filter.basedIn = { $regex: location, $options: "i" };
        }

        const stores = await Store.find(filter);
        res.status(200).json(stores);
    } catch (error) {
        console.error("Failed searchStores function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}
