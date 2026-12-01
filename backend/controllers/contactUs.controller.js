const Contact = require("../models/contactUs.model");

/* ===============================
   1️⃣ Create Contact (Public)
=================================*/
exports.createContact = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      subject,
      message,
      type = "contact",
      program,
    } = req.body;

    const normalizedType = type === "callback" ? "callback" : "contact";
    const resolvedName = typeof name === "string" ? name.trim() : "";
    const resolvedPhone = typeof phone === "string" ? phone.trim() : "";
    const resolvedProgram = typeof program === "string" ? program.trim() : "";
    const resolvedEmail =
      typeof email === "string" && email.trim()
        ? email.trim()
        : resolvedPhone
        ? `${resolvedPhone.replace(/[^0-9]/g, "") || "lead"}@applicant.lms`
        : "";
    const resolvedSubject =
      typeof subject === "string" && subject.trim()
        ? subject.trim()
        : normalizedType === "callback"
        ? `Callback Request${resolvedProgram ? ` - ${resolvedProgram}` : ""}`
        : "";
    const resolvedMessage =
      typeof message === "string" && message.trim()
        ? message.trim()
        : normalizedType === "callback"
        ? `Requested callback${resolvedProgram ? ` for ${resolvedProgram}` : ""}`
        : "";

    if (
      !resolvedName ||
      !resolvedEmail ||
      !resolvedSubject ||
      !resolvedMessage ||
      (normalizedType === "callback" && !resolvedPhone)
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be filled",
      });
    }

    const newContact = await Contact.create({
      name: resolvedName,
      email: resolvedEmail,
      phone: resolvedPhone || undefined,
      subject: resolvedSubject,
      message: resolvedMessage,
      type: normalizedType,
      program: resolvedProgram || undefined,
      status: "pending",
    });

    res.status(201).json({
      success: true,
      message:
        normalizedType === "callback"
          ? "Callback request submitted successfully"
          : "Message sent successfully",
      data: newContact,
    });
  } catch (error) {
    console.error("Create Contact Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

/* ===============================
   2️⃣ Get All Contacts (Admin)
=================================*/
exports.getAllContacts = async (req, res) => {
  try {
    const { type, status } = req.query;
    const filter = {};

    if (type === "callback") {
      filter.$or = [
        { type: "callback" },
        { subject: { $regex: /^Callback Request/i } },
      ];
    } else if (type === "contact") {
      filter.type = "contact";
    }

    if (status && ["pending", "contacted", "resolved"].includes(status)) {
      filter.status = status;
    }

    const contacts = await Contact.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    console.error("Get Contacts Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

/* ===============================
   3️⃣ Get Single Contact Details
=================================*/
exports.getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    console.error("Get Contact Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

/* ===============================
   4️⃣ Update Contact Status (Admin)
=================================*/
exports.updateContactStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;
    const updateFields = {};

    if (status !== undefined) {
      if (!["pending", "contacted", "resolved"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid status value",
        });
      }
      updateFields.status = status;
    }

    if (notes !== undefined) {
      updateFields.notes = typeof notes === "string" ? notes.trim() : "";
    }

    if (Object.keys(updateFields).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true }
    );

    if (!updatedContact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Status updated successfully",
      data: updatedContact,
    });
  } catch (error) {
    console.error("Update Contact Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

/* ===============================
   5️⃣ Delete Contact (Admin)
=================================*/
exports.deleteContact = async (req, res) => {
  try {
    const deletedContact = await Contact.findByIdAndDelete(req.params.id);  

    if (!deletedContact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact deleted successfully",
    });
  } catch (error) {
    console.error("Delete Contact Error:", error);
    res.status(500).json({  
      success: false,
      message: "Server Error",
    });
  }
};
