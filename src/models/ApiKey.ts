import mongoose from "mongoose";

const ApiKeySchema = new mongoose.Schema({
  name: { type: String, required: true },
  key: { type: String, required: true, unique: true },
  usageCount: { type: Number, default: 0 },
  lastUsed: { type: Date, default: Date.now },
  totalLimit: { type: Number, default: 50 },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("ApiKey", ApiKeySchema);
