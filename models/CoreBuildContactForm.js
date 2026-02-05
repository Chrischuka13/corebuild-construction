const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
   name: {
      type: String,
      required: [true, "Please provide a name"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, "Please provide a number"],
    },
    company: {
      type: String,
      default: "",
    },

},
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Corebuild_user", userSchema)