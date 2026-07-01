const mongoose = require('mongoose');

const fileTransferSchema = new mongoose.Schema(
  {
    originalName: { type: String, required: true },
    s3Key: { type: String, required: true },
    s3Url: { type: String, required: true },
    sizeBytes: { type: Number, required: true },
    mimeType: { type: String, required: true },
    shortId: { type: String, required: true, unique: true, index: true },
    downloads: { type: Number, default: 0 },
    expiresAt: {
      type: Date,
      required: true,
      default: () => new Date(+new Date() + 24 * 60 * 60 * 1000), // 24 hours
    },
    uploaderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    password: {
      type: String,
      default: null,
    },
    hasPassword: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

fileTransferSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('FileTransfer', fileTransferSchema);
