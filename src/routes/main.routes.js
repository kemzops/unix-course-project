import { Router } from "express";
import render from "../utils/render.js";

const router = Router();

router.get("/", (req, res) => {
  return res.status(200).send(render("index"));
});

router.get("/restaurants", (req, res) => {
  return res.status(200).send(render("restaurants"));
});

router.get("/recommend", (req, res) => {
  return res.status(200).send(render("recommend"));
});

router.get("/team", (req, res) => {
  return res.status(200).send(render("team"));
});

export default router;