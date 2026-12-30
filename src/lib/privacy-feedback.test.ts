import { describe, expect, it } from "vitest";
import { scenarios } from "./privacy-practice";
import { localFeedback } from "./privacy-feedback";
describe("local feedback", () => {
 for (const [i, s] of scenarios.entries()) {
  it(`case ${i} accepts correct choice`, () => expect(localFeedback(i, s.ok ? "ok" : "riskant")).toEqual({correct: true, explanation: s.answer}));
  it(`case ${i} rejects incorrect choice`, () => expect(localFeedback(i, s.ok ? "riskant" : "ok").correct).toBe(false));
 }
 it("rejects out-of-range case", () => expect(() => localFeedback(-1,"ok")).toThrow(RangeError));
});
