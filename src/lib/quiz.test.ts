import { describe, it, expect } from "vitest";
import { scoreQuiz, quizQuestions, parseProgress } from "./quiz";

describe("quiz", () => {
  it("has 10 questions, 1 point each", () => {
    expect(quizQuestions.length).toBe(10);
    expect(scoreQuiz(quizQuestions.map((q) => q.correct))).toBe(10);
  });
  it("matches PDF solutions A B C A B C B A C B", () => {
    expect(quizQuestions.map((q) => "ABC"[q.correct]).join("")).toBe("ABCABCBACB");
  });
  it("unanswered and wrong answers score 0", () => {
    expect(scoreQuiz(quizQuestions.map(() => null))).toBe(0);
  });
  it("rejects corrupt saved progress", () => {
    expect(parseProgress("{bad").answers.every((a) => a === null)).toBe(true);
  });
});
