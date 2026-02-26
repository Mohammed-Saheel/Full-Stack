const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

router.post("/", async (req, res) => {
    try {
        const event = new Event(req.body);
        await event.save();
        res.json(event);
    } catch (err) { res.status(500).json({ error: err }); }
});

router.get("/", async (req, res) => {
    try { res.json(await Event.find()); }
    catch (err) { res.status(500).json({ error: err }); }
});

router.get("/:id", async (req, res) => {
    try { res.json(await Event.findById(req.params.id)); }
    catch (err) { res.status(500).json({ error: err }); }
});

router.put("/:id", async (req, res) => {
    try { res.json(await Event.findByIdAndUpdate(req.params.id, req.body, { new: true })); }
    catch (err) { res.status(500).json({ error: err }); }
});

router.delete("/:id", async (req, res) => {
    try { await Event.findByIdAndDelete(req.params.id); res.json({ message: "Event Deleted" }); }
    catch (err) { res.status(500).json({ error: err }); }
});

module.exports = router;