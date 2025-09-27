import expressAsyncHandler from "express-async-handler";
import contactModel from "../models/contactModel.js";

// @description Get all contacts
//@route GET /api/contacts
//@access public
const getContact = expressAsyncHandler(async (req, res) => {
    const contacts = await contactModel.find({ user_id: req.user.id });
    res.status(200).json(contacts);
});

// @description Get single contact
//@route GET /api/contacts/:id
//@access public
const getSingleContact = expressAsyncHandler(async (req, res) => {
    const contact = await contactModel.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json(contact);
});

// @description Create a contact
//@route POST /api/contacts
//@access public
const createContact = expressAsyncHandler(async (req, res) => {
    const { name, email, phone } = req.body; // Destructuring the fields
    if (!name || !email || !phone) {
        res.status(400);
        throw new Error("All fields are mandatory");
    }
    const contact = await contactModel.create({ name, email, phone, user_id: req.user.id });
    res.status(201).json(contact);
});

// @description Delete a contact
//@route DELETE /api/contacts/:id
//@access public
const deleteContact = expressAsyncHandler(async (req, res) => {
    console.time("Delete Contact");
    const contact = await contactModel.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }

    if (contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("User does n't  have permission to upgrade someone contacts");
    }

    await contactModel.findByIdAndDelete(req.params.id);
    // console.timeEnd("Delete Contact");
    res.status(200).json({ message: "Contact deleted successfully" });
});
// @description Update a contact
//@route PUT /api/contacts/:id
//@access public
const updateContact = expressAsyncHandler(async (req, res) => {
    const contact = await contactModel.findById({_id:req.params.id});
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }
    if (contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("User does n't  have permission to upgrade someone contacts");
    }
    const updatedContact = await contactModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true } // Added runValidators for validation
    );
    res.status(200).json(updatedContact);
});

export { getContact, getSingleContact, createContact, updateContact, deleteContact };