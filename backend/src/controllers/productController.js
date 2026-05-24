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

export async function createItem(req, res) {
    try {
        const { name, description, unitaryPrice, store } = req.body;

        if (!name || !description || !unitaryPrice || !store) {
            return res.status(400).json({ message: "Missing required fields." });
        }

        const storeExists = await Store.findById(store);
        if (!storeExists) {
            return res.status(404).json({ message: "Store not found." });
        }

        const newItem = new Item({
            name,
            description,
            unitaryPrice,
            store
        });

        await newItem.save();
        res.status(201).json({ 
            message: "Item created successfully.",
            itemId: newItem._id,
            item: newItem 
        });
    } catch (error) {
        console.error("Failed createItem function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function updateItem(req, res) {
    try {
        const { id } = req.params;
        const updates = req.body;

        const item = await Item.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
        
        if (!item) {
            return res.status(404).json({ message: "Item not found." });
        }

        res.status(200).json({ 
            message: "Item updated successfully.",
            item 
        });
    } catch (error) {
        console.error("Failed updateItem function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function deleteItem(req, res) {
    try {
        const { id } = req.params;
        
        const item = await Item.findByIdAndDelete(id);
        
        if (!item) {
            return res.status(404).json({ message: "Item not found." });
        }

        res.status(200).json({ message: "Item deleted successfully." });
    } catch (error) {
        console.error("Failed deleteItem function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function getItemsByStore(req, res) {
    try {
        const { storeId } = req.params;
        
        const storeExists = await Store.findById(storeId);
        if (!storeExists) {
            return res.status(404).json({ message: "Store not found." });
        }

        const items = await Item.find({ store: storeId });
        res.status(200).json(items);
    } catch (error) {
        console.error("Failed getItemsByStore function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function filterItems(req, res) {
    try {
        const { minPrice, maxPrice, store, search } = req.query;
        const filter = {};

        if (store) {
            filter.store = store;
        }

        if (minPrice || maxPrice) {
            filter.unitaryPrice = {};
            if (minPrice) filter.unitaryPrice.$gte = parseFloat(minPrice);
            if (maxPrice) filter.unitaryPrice.$lte = parseFloat(maxPrice);
        }

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ];
        }

        const items = await Item.find(filter).populate("store");
        res.status(200).json(items);
    } catch (error) {
        console.error("Failed filterItems function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}
