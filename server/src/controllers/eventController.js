import { validationResult } from "express-validator";
import * as eventService from "../services/eventService.js";

export async function listEvents(req, res, next) {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 3;
    const result = await eventService.listEvents({ page, limit, category: req.query.category });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

// TODO Task 1b
// 1. Read the validation result with validationResult(req).
//    If it is not empty, respond 400 with { errors: errors.array() }.
// 2. Otherwise call eventService.createEvent({ title, capacity, category })
//    (convert capacity to a number) and respond 201 with the new event.
// Send any thrown error to next(err).
export async function createEvent(req, res, next) {
  res.status(501).json({ error: "TODO" });
}

// TODO Task 1c
// Read the id from req.params (convert to a number) and call eventService.getEvent(id).
// Respond 200 with the event, or 404 with { error: "Event not found" } if it is null.
// Send any thrown error to next(err).
export async function getEvent(req, res, next) {
  res.status(501).json({ error: "TODO" });
}

export async function register(req, res, next) {
  try {
    const registration = await eventService.registerForEvent(Number(req.params.id), req.body.name);
    res.status(201).json(registration);
  } catch (err) {
    next(err);
  }
}
