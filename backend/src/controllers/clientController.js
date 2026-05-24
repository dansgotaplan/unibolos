import Client from "../models/Client.js";

export async function getClientProfile(req, res) {
    try {
        const { id } = req.params;
        const client = await Client.findById(id);
        
        if (!client) {
            return res.status(404).json({ message: "Client not found." });
        }

        res.status(200).json(client);
    } catch (error) {
        console.error("Failed getClientProfile function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function updateClientProfile(req, res) {
    try {
        const { id } = req.params;
        const updates = req.body;

        // Prevent password updates through this endpoint
        delete updates.password;

        const client = await Client.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
        
        if (!client) {
            return res.status(404).json({ message: "Client not found." });
        }

        res.status(200).json({ 
            message: "Client profile updated successfully.",
            client 
        });
    } catch (error) {
        console.error("Failed updateClientProfile function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}

export async function deleteClient(req, res) {
    try {
        const { id } = req.params;
        
        const client = await Client.findByIdAndDelete(id);
        
        if (!client) {
            return res.status(404).json({ message: "Client not found." });
        }

        res.status(200).json({ message: "Client account deleted successfully." });
    } catch (error) {
        console.error("Failed deleteClient function call.", error);
        res.status(500).json({ message: "Internal server error." });
    }
}
