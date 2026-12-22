import { Router } from "express";
import render from "../utils/render.js";

const router = Router();

router.get("/", (req, res) => {
  const template = render("index");
  return res.status(200).send(template);
});

export default router;
