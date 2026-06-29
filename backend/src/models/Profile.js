const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    dateOfBirth: { type: Date, required: true },
    gender: { type: String, enum: ['male', 'female'], required: true },
    religion: { type: String, required: true },
    caste: { type: String, default: '' },
    motherTongue: { type: String, default: '' },
    heightCm: { type: Number },
    maritalStatus: {
      type: String,
      enum: ['never_married', 'divorced', 'widowed'],
      default: 'never_married',
    },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    country: { type: String, default: 'India' },
    education: { type: String, default: '' },
    profession: { type: String, default: '' },
    annualIncome: { type: String, default: '' },
    about: { type: String, default: '' },
    photo: { type: String, default: '' },
    preferences: {
      ageMin: { type: Number, default: 21 },
      ageMax: { type: Number, default: 40 },
      religions: { type: [String], default: [] },
    },
  },
  { timestamps: true }
);

profileSchema.virtual('age').get(function () {
  if (!this.dateOfBirth) return null;
  const diff = Date.now() - new Date(this.dateOfBirth).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
});

profileSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Profile', profileSchema);
