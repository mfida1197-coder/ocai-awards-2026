const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const BCRYPT_COST = 10;
const ROLES = ['user', 'admin'];

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // select: false keeps the hash out of every query unless a service asks for it by name.
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ROLES, default: 'user' },
  },
  { timestamps: true },
);

userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) {
    return;
  }
  this.password = await bcrypt.hash(this.password, BCRYPT_COST);
});

userSchema.methods.isPasswordMatch = function isPasswordMatch(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// A second guard: even a document loaded with the hash never serialises it.
userSchema.set('toJSON', {
  transform: (document, json) => {
    delete json.password;
    delete json.__v;
    return json;
  },
});

const User = mongoose.model('User', userSchema);

module.exports = User;
module.exports.ROLES = ROLES;
