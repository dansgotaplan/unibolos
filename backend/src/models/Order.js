import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    store: {type: mongoose.Schema.Types.ObjectId, ref: "Store", required: true},
    client: {type: mongoose.Schema.Types.ObjectId, ref: "Client", required: true},
    reviewByStore: {rating: Number, message: String},
    reviewByClient: {rating: Number, message: String},
    content: [{
        item: {type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true},
        unitaryPrice: {type: Number, required: true},
        quantity: {type: Number, required: true, default: 1},
        totalProductPrice: {type: Number, required: true}
    }],
    subTotal: {type: Number},
    modifiers: [{ //taxes or discounts
        label: {type: String, required: true},
        value: {type: Number, required: true}
    }]
},
{timestamps: true});

const Order = mongoose.model("Order", orderSchema);
export default Order;

// =========================================================================
// TODO: Implement a pre-save middleware hook ('save') to automatically:
// 1. Fetch the original price from the Product schema using item.product ID.
// 2. Multiply unitaryPrice by quantity (Note: Add a 'quantity' field to content if needed).
// 3. Set totalProductPrice for each item.
// 4. Calculate subTotal by summing up all totalProductPrices.
// 5. Apply modifiers (taxes/discounts) to calculate a final order total.
// =========================================================================