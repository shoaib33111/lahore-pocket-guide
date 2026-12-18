import express from "express";
import { getPlaces, getPlaceById, createPlace, updatePlace, deletePlace } from "../controllers/placeController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getPlaces);
router.get("/:id", getPlaceById);
router.post("/", protect, adminOnly, createPlace);
router.put("/:id", protect, adminOnly, updatePlace);
router.delete("/:id", protect, adminOnly, deletePlace);

export default router;
