import { prisma } from "../db.js";
import * as eventRepository from "../repositories/eventRepository.js";

export function createEvent(data) {
  return eventRepository.create(data);
}

export function getEvent(id) {
  return eventRepository.findById(id);
}

// TODO Task 2a
// Return { data, page, limit, total }.
//  - skip = (page - 1) * limit, take = limit
//  - if category is given, filter with where = { category }, otherwise where = {}
//  - total is the count of rows that match the same where
// Use eventRepository.list({ where, skip, take }) and eventRepository.count(where).
export async function listEvents({ page, limit, category }) {
  return { data: [], page, limit, total: 0 };
}

// TODO Task 2b
// Register a person for an event. Do all of this in ONE prisma.$transaction(async (tx) => { ... }),
// and use tx.event / tx.registration inside it:
//  - find the event with tx.event.findUnique; if missing throw an Error with err.status = 404
//  - if seatsTaken >= capacity throw an Error with err.status = 409 ("Event is full")
//  - add 1 to seatsTaken (use { increment: 1 }) with tx.event.update
//  - create the registration { name, eventId } with tx.registration.create and return it
export async function registerForEvent(eventId, name) {
  throw new Error("TODO");
}
