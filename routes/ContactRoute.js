import express from 'express';
const router = express.Router();
// import { getContact } from '../controllers/ContactController.';
import { getContact, getSingleContact, createContact, updateContact, deleteContact } from '../controllers/ContactController.js';
import validateToken from '../middleware/validateTokenHandler.js';

router.use(validateToken);


router.get("/", getContact);
router.get("/:id", getSingleContact);

router.post("/", createContact);

router.put("/:id", updateContact);
router.delete("/:id", deleteContact);
export default router;