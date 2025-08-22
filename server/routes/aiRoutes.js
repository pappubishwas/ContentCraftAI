import express from "express";
import { auth } from "../middlewares/auth.js";
import {
  gernerateArticle,
  gernerateBlogTitle,
  gernerateImage,
  removeImageBackground,
  removeImageObject,
  resumeReview,
} from "../controllers/aiController.js";
import { upload } from "../config/multer.js";

const aiRouter = express.Router();

aiRouter.post("/generate-article", auth, gernerateArticle);
aiRouter.post("/generate-blog-title", auth, gernerateBlogTitle);
aiRouter.post("/generate-image", auth, gernerateImage);
aiRouter.post(
  "/remove-image-background",
  upload.single("image"),
  auth,
  removeImageBackground
);
aiRouter.post(
  "/remove-image-object",
  upload.single("image"),
  auth,
  removeImageObject
);
aiRouter.post("/resume-review", upload.single("resume"), auth, resumeReview);

export default aiRouter;
