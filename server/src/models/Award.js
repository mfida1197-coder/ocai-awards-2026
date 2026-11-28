const mongoose = require('mongoose');

const awardSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    eligibilityCriteria: { type: String, required: true, trim: true, maxlength: 1000 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

awardSchema.index({ isActive: 1, title: 1 });

awardSchema.set('toJSON', {
  transform: (document, json) => {
    delete json.__v;
    return json;
  },
});

module.exports = mongoose.model('Award', awardSchema);
