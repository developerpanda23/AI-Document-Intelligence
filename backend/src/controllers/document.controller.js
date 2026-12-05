import Document from "../models/document.model.js";
import { unlink } from "fs/promises";
export const uploadDocument = async (req, res) => {
    try {
        const document = await Document.create({
            user: req.user._id,
            originalName: req.file.originalname,
            fileName: req.file.filename,
            filePath: req.file.path,
            mimeType: req.file.mimetype,
            fileSize: req.file.size
        });

        res.status(201).json({
            message: "Document uploaded successfully",
            document
        });

    } catch (error) {
        res.status(500).json({
            message: "Document upload failed",
            error: error.message
        });
    }
};

export const getAllDocuments = async (req, res) => {
    try {
        const documents = await Document.find({
            user: req.user._id
        });

        res.status(200).json({
            message: "Documents fetched successfully",
            documents
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch documents",
            error: error.message
        });
    }
};

export const getSingleDocument = async (req, res) => {
    try {
        const document = await Document.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!document) {
            return res.status(404).json({
                message: "Document not found"
            });
        }

        res.status(200).json({
            message: "Document fetched successfully",
            document
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch document",
            error: error.message
        });
    }
};

export const deleteDocument = async (req, res) => {
    try {
        const document = await Document.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!document) {
            return res.status(404).json({
                message: "Document not found"
            });
        }

        await unlink(document.filePath);

        await Document.findByIdAndDelete(document._id);

        res.status(200).json({
            message: "Document deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete document",
            error: error.message
        });
    }
};

export const downloadDocument = async (req, res) => {
    try {
        const document = await Document.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!document) {
            return res.status(404).json({
                message: "Document not found"
            });
        }

        res.download(document.filePath, document.originalName);

    } catch (error) {
        res.status(500).json({
            message: "Failed to download document",
            error: error.message
        });
    }
};