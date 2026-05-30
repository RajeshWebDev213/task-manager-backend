import Project from "../models/Project.js";
export const createProject = async (
  req,
  res
) => {
  try {
const project =
  await Project.create({
    title: req.body.title,
    description: req.body.description,
    deadline: req.body.deadline,
  });

    res.status(201).json(project);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getProjects =
  async (req, res) => {

    const projects =
      await Project.find();

    res.json(projects);
  };

export const deleteProject =
  async (req, res) => {
    await Project.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Project deleted",
    });
  };
  export const updateProject = async (
  req,
  res
) => {
  try {
    const project =
      await Project.findById(
        req.params.id
      );

    if (!project) {
      return res.status(404).json({
        message:
          "Project not found",
      });
    }

    project.title =
      req.body.title ||
      project.title;

    project.description =
      req.body.description ||
      project.description;

    await project.save();

    res.json(project);
  } catch (error) {
    res.status(500).json({
      message:
        error.message,
    });
  }
};
export const getProjectById = async (
  req,
  res
) => {

  const project =
    await Project.findById(
      req.params.id
    );

  if (!project) {
    return res.status(404).json({
      message:
        "Project not found",
    });
  }

  res.json(project);
};