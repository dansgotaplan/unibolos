import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    unitaryPrice: {type: Number, required: true},
    store: {type: mongoose.Schema.Types.ObjectId, ref: "Store", required: true}
}, {timestamps: true});

const Item = mongoose.model("Item", itemSchema);
export default Item;