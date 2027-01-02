import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
    },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

// runs before every save
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return; // already hashed
  this.password = await bcrypt.hash(this.password, 10);
});

// used at login, in class 8
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
