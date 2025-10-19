"use server";

import { aiStepByStepSolver } from "@/ai/flows/ai-step-by-step-solver";
import { solveWordProblem } from "@/ai/flows/solve-word-problem-flow";

type FormState = {
  solution: string;
  error: string | null;
};

export async function solveProblemAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const problem = formData.get("problem");

  if (!problem || typeof problem !== "string" || problem.trim().length < 5) {
    return {
      solution: "",
      error: "Please enter a valid math problem.",
    };
  }

  try {
    const result = await aiStepByStepSolver({ problem });
    return {
      solution: result.solution,
      error: null,
    };
  } catch (error) {
    console.error(error);
    return {
      solution: "",
      error: "An error occurred while solving the problem. Please try again.",
    };
  }
}

export async function solveWordProblemAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const problem = formData.get("problem");

  if (!problem || typeof problem !== "string" || problem.trim().length < 10) {
    return {
      solution: "",
      error: "Please enter a valid math word problem.",
    };
  }

  try {
    const result = await solveWordProblem({ problem });
    return {
      solution: result.solution,
      error: null,
    };
  } catch (error) {
    console.error(error);
    return {
      solution: "",
      error: "An error occurred while solving the word problem. Please try again.",
    };
  }
}
