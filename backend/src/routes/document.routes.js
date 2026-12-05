import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";
import { uploadDocument , getAllDocuments ,getSingleDocument , deleteDocument , downloadDocument} from "../controllers/document.controller.js";

const router = express.Router();
router.post(
    "/upload",
    protect,
    upload.single("document"),
    uploadDocument
);
router.get("/", protect, getAllDocuments);
router.get("/:id", protect, getSingleDocument);
router.delete("/:id", protect, deleteDocument);
router.get("/:id/download", protect, downloadDocument);
export default router;