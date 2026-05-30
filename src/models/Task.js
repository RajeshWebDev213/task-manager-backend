import mongoose from "mongoose";

const taskSchema =
  new mongoose.Schema(
    {
      title: String,

      description: String,

      status: {
        type: String,
        default: "Pending",
      },

      project: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "Project",
      },
    },
    {
      timestamps: true,
    }
  );

export default mongoose.model(
  "Task",
  taskSchema
);