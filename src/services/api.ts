import type { Category, Question } from "../types";
import { decodeHtmlEntities, shuffleArray } from "../utils/helpers";

const API_BASE = "https://opentdb.com";

async function fetchWithRetry(
  url: string,
  options: RequestInit = {},
  retries = 3,
  timeoutMs = 10000
): Promise<Response> {
  for (let attempt = 0; attempt < retries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res;
    } catch (err) {
      clearTimeout(timer);
      if (attempt === retries - 1) throw err;
      await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt))); // 1s, 2s, 4s
    }
  }
  throw new Error("Unreachable");
}

export async function fetchCategories(): Promise<Category[]> {
  const res = await fetchWithRetry(`${API_BASE}/api_category.php`);
  const data = (await res.json()) as {
    trivia_categories?: Array<{ id: unknown; name: unknown }>;
  };
  const list = data.trivia_categories ?? [];
  const categories: Category[] = list
    .filter((c) => typeof c?.id === "number" && typeof c?.name === "string")
    .map((c) => ({ id: c.id as number, name: c.name as string }));
  if (!categories.length) throw new Error("No categories available");
  return categories;
}

export async function fetchQuestions(categoryId: number): Promise<Question[]> {
  const url = `${API_BASE}/api.php?amount=10&category=${categoryId}&type=multiple`;
  const res = await fetchWithRetry(url);
  const data = (await res.json()) as {
    response_code?: number;
    results?: Array<{
      category?: unknown;
      type?: unknown;
      difficulty?: unknown;
      question?: unknown;
      correct_answer?: unknown;
      incorrect_answers?: unknown;
    }>;
  };

  if (data.response_code !== 0) {
    throw new Error(`API response_code ${data.response_code}`);
  }

  const questionsRaw = data.results ?? [];
  const questions: Question[] = questionsRaw
    .map((q) => ({
      category: String(q.category ?? ""),
      type: "multiple" as const,
      difficulty:
        q.difficulty === "easy" ||
        q.difficulty === "medium" ||
        q.difficulty === "hard"
          ? q.difficulty
          : "easy",
      question: decodeHtmlEntities(String(q.question ?? "")),
      correct_answer: decodeHtmlEntities(String(q.correct_answer ?? "")),
      incorrect_answers: shuffleArray(
        (Array.isArray(q.incorrect_answers) ? q.incorrect_answers : [])
          .slice(0, 3)
          .map((a) => decodeHtmlEntities(String(a)))
      ).slice(0, 3) as [string, string, string],
    }))
    .filter(
      (q): q is Question =>
        q.question.length > 0 &&
        q.correct_answer.length > 0 &&
        Array.isArray(q.incorrect_answers) &&
        q.incorrect_answers.length === 3
    );

  if (questions.length !== 10) {
    throw new Error("Expected 10 questions");
  }
  return questions;
}
