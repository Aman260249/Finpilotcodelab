const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// =====================================
// User Schema
// =====================================

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },
  },

  {
    timestamps: true,
  }
);

// =====================================
// Password Hashing
// =====================================

userSchema.pre("save", async function () {
  // Password hasn't changed
  if (!this.isModified("password")) {
    return;
  }

  // Generate salt
  const salt = await bcrypt.genSalt(10);

  // Hash password
  this.password = await bcrypt.hash(
    this.password,
    salt
  );
});

// =====================================
// Compare Password
// =====================================

userSchema.methods.matchPassword = async function (
  enteredPassword
) {
  return bcrypt.compare(
    enteredPassword,
    this.password
  );
};

// =====================================
// Export Model
// =====================================

module.exports = mongoose.model(
  "User",
  userSchema
);