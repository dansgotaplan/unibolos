import Order from "../models/Order.js";
import Item from "../models/Item.js";
import Store from "../models/Store.js";
import Client from "../models/Client.js";

export async function createOrder(req, res) {
    try {
        const { store, client, content, modifiers } = req.body;

        if (!store || !client || !content || !Array.isArray(content) || content.length === 0) {
            return res.status(400).json({ message: "Missing required fields or invalid content." });
        }

        const storeExists = await Store.findById(store);
        const clientExists = await Client.findById(client);

        if (!storeExists || !clientExists) {
            return res.status(404).json({ message: "Store or client not found." });
        }

        let subTotal = 0;
        const validatedContent = [];

        for (const item of content) {
            const dbItem = await Item.findById(item.item);
            if (!dbItem) {
                return res.status(404).json({ message: `Item ${item.item} not found.` });
            }

            const itemQuantity = item.quantity || 1;
            const itemTotal = dbItem.unitaryPrice * itemQuantity;

            validatedContent.push({
                item: item.item,
                unitaryPrice: dbItem.unitaryPrice,
                quantity: itemQuantity,
                totalProductPrice: itemTotal
            });

            subTotal += itemTotal;
        }

        // Apply modifiers (taxes/discounts)
        let total = subTotal;
        if (modifiers && Array.isArray(modifiers)) {
            for (const modifier of modifiers) {
                total += modifier.value;
            }
        }

        const newOrder = new Order({
            store,
            client,
            content: validatedContent,
            subTotal,
            modifiers: modifiers || []
        });

        await newOrder.save();
        res.status(201).json({ 
            message: "Order created successfully.",
            orderId: newOrder._id,
            order: newOrder,
            total
        });
    } catch (error) {
        console.error("Failed createOrder function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function getOrderById(req, res) {
    try {
        const { id } = req.params;
        const order = await Order.findById(id)
            .populate("store")
            .populate("client")
            .populate("content.item");
        
        if (!order) {
            return res.status(404).json({ message: "Order not found." });
        }

        res.status(200).json(order);
    } catch (error) {
        console.error("Failed getOrderById function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function getOrdersByClient(req, res) {
    try {
        const { clientId } = req.params;
        
        const clientExists = await Client.findById(clientId);
        if (!clientExists) {
            return res.status(404).json({ message: "Client not found." });
        }

        const orders = await Order.find({ client: clientId })
            .populate("store")
            .populate("content.item");
        
        res.status(200).json(orders);
    } catch (error) {
        console.error("Failed getOrdersByClient function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function getOrdersByStore(req, res) {
    try {
        const { storeId } = req.params;
        
        const storeExists = await Store.findById(storeId);
        if (!storeExists) {
            return res.status(404).json({ message: "Store not found." });
        }

        const orders = await Order.find({ store: storeId })
            .populate("client")
            .populate("content.item");
        
        res.status(200).json(orders);
    } catch (error) {
        console.error("Failed getOrdersByStore function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function updateOrderStatus(req, res) {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ message: "Status field required." });
        }

        const order = await Order.findByIdAndUpdate(
            id, 
            { status }, 
            { new: true, runValidators: true }
        ).populate("store").populate("client").populate("content.item");
        
        if (!order) {
            return res.status(404).json({ message: "Order not found." });
        }

        res.status(200).json({ 
            message: "Order status updated successfully.",
            order 
        });
    } catch (error) {
        console.error("Failed updateOrderStatus function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function addOrderReview(req, res) {
    try {
        const { id } = req.params;
        const { reviewByClient, reviewByStore } = req.body;

        const updates = {};
        if (reviewByClient) updates.reviewByClient = reviewByClient;
        if (reviewByStore) updates.reviewByStore = reviewByStore;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: "At least one review field required." });
        }

        const order = await Order.findByIdAndUpdate(
            id, 
            updates, 
            { new: true, runValidators: true }
        ).populate("store").populate("client").populate("content.item");
        
        if (!order) {
            return res.status(404).json({ message: "Order not found." });
        }

        res.status(200).json({ 
            message: "Order review added successfully.",
            order 
        });
    } catch (error) {
        console.error("Failed addOrderReview function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}
