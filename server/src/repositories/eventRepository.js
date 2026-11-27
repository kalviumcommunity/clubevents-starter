import { prisma } from "../db.js";

// Provided. Plain database calls. No business rules here.
export function list({ where, skip, take }) {
  return prisma.event.findMany({ where, skip, take, orderBy: { id: "asc" } });
}

export function count(where) {
  return prisma.event.count({ where });
}

export function findById(id) {
  return prisma.event.findUnique({ where: { id } });
}

export function create(data) {
  return prisma.event.create({ data });
}
