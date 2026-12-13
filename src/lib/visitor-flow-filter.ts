import { z } from "zod";

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => {
  const date = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}, "Ogiltigt datum");

export const visitorFlowFilterSchema = z.object({
  from: day,
  to: day,
  source: z.string().max(200).optional(),
}).refine(value => value.from <= value.to, "Startdatum måste vara före slutdatum");

export type VisitorFlowDateRange = { from: string; to: string };