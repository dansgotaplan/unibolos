import mongoose from "mongoose";

const storeSchema = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    basedIn: {type: String, required: true},

    email: {type: String, required: true},
    password: {type: String, required: true},

    contact: {
        cellPhone: {type: String},
        instagramUrl: {type: String},
        personalWebsiteUrl: {type: String} 
    }
},
{timestamps: true});

const Store = mongoose.model("Store", storeSchema);
export default Store;