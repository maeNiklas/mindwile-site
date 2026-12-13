import { expect, test } from "bun:test";
import { interestSchema } from "./interest.functions";

test("intresse kan skickas med endast namn och e-postadress", () => {
  expect(interestSchema.parse({ name: "Anna Andersson", email: "anna@example.com" })).toEqual({
    name: "Anna Andersson",
    email: "anna@example.com",
  });
});

test("namn krävs fortfarande", () => {
  expect(interestSchema.safeParse({ name: "", email: "anna@example.com" }).success).toBe(false);
});

test("en giltig e-postadress krävs fortfarande", () => {
  expect(interestSchema.safeParse({ name: "Anna", email: "ogiltig" }).success).toBe(false);
});