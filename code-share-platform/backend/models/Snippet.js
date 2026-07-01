const mongoose = require('mongoose');

const snippetSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: 'Untitled Snippet',
    },
    content: {
      type: String,
      required: [true, 'Snippet content is required'],
    },
    language: {
      type: String,
      required: [true, 'Language is required'],
      default: 'javascript',
    },
    shortId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    expiresAt: {
      type: Date,
      default: null,
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// TTL index — MongoDB will automatically delete documents when expiresAt is reached
snippetSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Snippet', snippetSchema);
