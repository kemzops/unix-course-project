import { Router } from "express";
import render from "../utils/render.js";

const router = Router();

const SYNONYM_DB = {
  happy: { synonyms: ["joyful", "cheerful", "glad", "content"], category: "Emotion" },
  fast: { synonyms: ["quick", "rapid", "swift", "speedy"], category: "Speed" },
  smart: { synonyms: ["intelligent", "clever", "bright", "wise"], category: "Intellect" },
  big: { synonyms: ["large", "huge", "enormous", "massive"], category: "Size" },
  small: { synonyms: ["tiny", "little", "miniature", "compact"], category: "Size" },
  beautiful: { synonyms: ["pretty", "gorgeous", "lovely", "attractive"], category: "Appearance" },
  angry: { synonyms: ["furious", "mad", "irritated", "annoyed"], category: "Emotion" },
  calm: { synonyms: ["peaceful", "quiet", "tranquil", "serene"], category: "Emotion" },
  difficult: { synonyms: ["hard", "tough", "challenging", "complex"], category: "Difficulty" },
  easy: { synonyms: ["simple", "effortless", "straightforward"], category: "Difficulty" },
  brave: { synonyms: ["courageous", "fearless", "bold", "heroic"], category: "Character" },
  cold: { synonyms: ["chilly", "freezing", "icy", "cool"], category: "Temperature" },
  hot: { synonyms: ["warm", "boiling", "scorching", "heated"], category: "Temperature" },
  start: { synonyms: ["begin", "commence", "initiate", "launch"], category: "Action" },
  end: { synonyms: ["finish", "conclude", "complete", "terminate"], category: "Action" },
  important: { synonyms: ["crucial", "vital", "essential", "significant"], category: "Value" },
  funny: { synonyms: ["hilarious", "amusing", "comical", "laughable"], category: "Humor" },
  quiet: { synonyms: ["silent", "hushed", "muted", "still"], category: "Sound" },
};

// GUI Routes
router.get("/", (req, res) => {
  return res.status(200).send(render("index"));
});

router.get("/words", (req, res) => {
  const words = Object.entries(SYNONYM_DB).map(([word, info]) => ({
    word,
    synonyms: info.synonyms,
    category: info.category,
  }));
  return res.status(200).send(render("words", { words }));
});

router.get("/team", (req, res) => {
  return res.status(200).send(render("team"));
});

// API Routes
router.get("/api/synonyms", (req, res) => {
  const rawWord = (req.query.word || "").toString().trim().toLowerCase();

  if (!rawWord) {
    return res.status(400).json({
      word: "",
      found: false,
      synonyms: [],
      error: "Please provide a word.",
    });
  }

  const entry = SYNONYM_DB[rawWord];

  if (!entry) {
    return res.status(200).json({
      word: rawWord,
      found: false,
      synonyms: [],
      message: "Word not found in database.",
    });
  }

  return res.status(200).json({
    word: rawWord,
    found: true,
    synonyms: entry.synonyms,
    category: entry.category,
  });
});

router.get("/api/words", (req, res) => {
  const words = Object.entries(SYNONYM_DB).map(([word, info]) => ({
    word,
    synonyms: info.synonyms,
    category: info.category,
  }));
  return res.status(200).json({ count: words.length, words });
});

export default router;