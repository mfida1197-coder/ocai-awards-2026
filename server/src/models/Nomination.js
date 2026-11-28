const mongoose = require('mongoose');

const NOMINATION_STATUSES = ['Pending', 'Accepted', 'Rejected'];
const AGE_GROUPS = ['8-17', '18-25', '26-40', '41+'];
const NOMINATE_FOR_OPTIONS = ['self', 'someone'];
const MINOR_AGE_GROUP = '8-17';

function guardianRequired() {
  return this.ageGroup === MINOR_AGE_GROUP;
}

const nominationSchema = new mongoose.Schema(
  {
    nominationId: { type: String, required: true, unique: true },
    submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    award: { type: mongoose.Schema.Types.ObjectId, ref: 'Award', required: true },
    nominateFor: { type: String, enum: NOMINATE_FOR_OPTIONS, required: true },
    nomineeName: { type: String, required: true, trim: true, maxlength: 80 },
    nomineeEmail: { type: String, required: true, lowercase: true, trim: true },
    nomineePhone: { type: String, required: true, trim: true },
    socialProfileUrl: { type: String, trim: true, default: '' },
    biography: { type: String, required: true, trim: true, maxlength: 1000 },
    ageGroup: { type: String, enum: AGE_GROUPS, required: true },
    guardianName: { type: String, trim: true, required: guardianRequired },
    guardianContact: { type: String, trim: true, required: guardianRequired },
    status: { type: String, enum: NOMINATION_STATUSES, default: 'Pending' },
    adminRemarks: { type: String, trim: true, maxlength: 500, default: '' },
  },
  { timestamps: true },
);

// The database refuses a second nomination of the same person for the same award by the same user.
nominationSchema.index({ submittedBy: 1, nomineeEmail: 1, award: 1 }, { unique: true });
// Supports the distinct-category count that backs the two-category limit.
nominationSchema.index({ submittedBy: 1, award: 1 });
nominationSchema.index({ status: 1, createdAt: -1 });

nominationSchema.set('toJSON', {
  transform: (document, json) => {
    delete json.__v;
    return json;
  },
});

const Nomination = mongoose.model('Nomination', nominationSchema);

module.exports = Nomination;
module.exports.NOMINATION_STATUSES = NOMINATION_STATUSES;
module.exports.AGE_GROUPS = AGE_GROUPS;
module.exports.NOMINATE_FOR_OPTIONS = NOMINATE_FOR_OPTIONS;
module.exports.MINOR_AGE_GROUP = MINOR_AGE_GROUP;
