import Store from "../models/Store.js";
import Client from "../models/Client.js";

// Store Registration
export async function registerStore(req, res) {
    try {
        const { name, description, basedIn, email, password, contact } = req.body;

        if (!name || !description || !basedIn || !email || !password) {
            return res.status(400).json({ message: "Missing required fields." });
        }

        const existingStore = await Store.findOne({ email });
        if (existingStore) {
            return res.status(400).json({ message: "Email already registered." });
        }

        const newStore = new Store({
            name,
            description,
            basedIn,
            email,
            password, // TODO: Hash password with bcrypt
            contact: contact || {}
        });

        await newStore.save();
        res.status(201).json({ 
            message: "Store registered successfully.",
            storeId: newStore._id,
            store: newStore
        });
    } catch (error) {
        console.error("Failed registerStore function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

// Store Login
export async function loginStore(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required." });
        }

        const store = await Store.findOne({ email });
        if (!store) {
            return res.status(401).json({ message: "Invalid credentials." });
        }

        // TODO: Compare password with bcrypt
        if (store.password !== password) {
            return res.status(401).json({ message: "Invalid credentials." });
        }

        res.status(200).json({ 
            message: "Login successful.",
            storeId: store._id,
            store: store
        });
    } catch (error) {
        console.error("Failed loginStore function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

// Client Registration
export async function registerClient(req, res) {
    try {
        const { name, basedIn, email, password } = req.body;

        if (!name || !basedIn || !email || !password) {
            return res.status(400).json({ message: "Missing required fields." });
        }

        const existingClient = await Client.findOne({ email });
        if (existingClient) {
            return res.status(400).json({ message: "Email already registered." });
        }

        const newClient = new Client({
            name,
            basedIn,
            email,
            password // TODO: Hash password with bcrypt
        });

        await newClient.save();
        res.status(201).json({ 
            message: "Client registered successfully.",
            clientId: newClient._id,
            client: newClient
        });
    } catch (error) {
        console.error("Failed registerClient function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

// Client Login
export async function loginClient(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required." });
        }

        const client = await Client.findOne({ email });
        if (!client) {
            return res.status(401).json({ message: "Invalid credentials." });
        }

        // TODO: Compare password with bcrypt
        if (client.password !== password) {
            return res.status(401).json({ message: "Invalid credentials." });
        }

        res.status(200).json({ 
            message: "Login successful.",
            clientId: client._id,
            client: client
        });
    } catch (error) {
        console.error("Failed loginClient function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}
