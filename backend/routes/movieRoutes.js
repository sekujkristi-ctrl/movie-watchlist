import express from "express";

import {
  getMovies,
  createMovie,
  updateMovie,
  deleteMovie,
} from "../controllers/movieController.js";

import protect from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.route("/")
  .get(getMovies)
  .post(createMovie);

router.route("/:id")
  .put(updateMovie)
  .delete(deleteMovie);

export default router;