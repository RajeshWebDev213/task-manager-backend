import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: String,

    description: String,

    deadline: String,

    completed: {
      type: Boolean,
      default: false,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Project",
  projectSchema
);