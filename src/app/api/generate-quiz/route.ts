import { MCQuestion, QuizRequest } from "@/lib/types";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

export async function POST(request: Request) {
  try {
    if (!GEMINI_API_KEY) {
      return Response.json(
        { error: "GEMINI_API_KEY is not configured. Please set it in .env.local" },
        { status: 500 }
      );
    }

    const body: QuizRequest = await request.json();
    const { code, difficulty, questionCount } = body;

    if (!code || !code.trim()) {
      return Response.json({ error: "Code snippet is required" }, { status: 400 });
    }

    // Build the prompt for Gemini
    const prompt = `You are an expert in algorithms and computer science. Generate exactly ${questionCount} multiple-choice questions (MCQs) to test understanding of the following code/algorithm.

Difficulty level: ${difficulty}

Code/Algorithm:
\`\`\`
${code}
\`\`\`

Requirements:
- Each question must test understanding of: algorithm logic, correctness, time/space complexity, edge cases, or behavior
- Questions should NOT be about syntax trivia, but about deep understanding
- Each question must have exactly 4 options, with only one correct answer
- Distractors (wrong options) should be plausible, based on common misconceptions
- Vary question types: some about output, some about complexity, some about edge cases, some about code behavior
- Return ONLY valid JSON, no markdown fences, no commentary

Format your response as a JSON array with exactly this structure (no other fields):
[
  {
    "question": "string",
    "options": ["string", "string", "string", "string"],
    "correctIndex": 0,
    "explanation": "string - explain why the correct answer is right and briefly why others are wrong"
  }
]`;

    const responseSchema = {
      type: "array",
      items: {
        type: "object",
        properties: {
          question: {
            type: "string",
            description: "The MCQ question text",
          },
          options: {
            type: "array",
            items: { type: "string" },
            minItems: 4,
            maxItems: 4,
            description: "Array of exactly 4 option strings",
          },
          correctIndex: {
            type: "integer",
            minimum: 0,
            maximum: 3,
            description: "Index of the correct option (0-3)",
          },
          explanation: {
            type: "string",
            description: "Explanation of the correct answer and why others are wrong",
          },
        },
        required: ["question", "options", "correctIndex", "explanation"],
      },
      minItems: questionCount,
      maxItems: questionCount,
    };

    const response = await fetch(GEMINI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY ?? "",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Gemini API error:", errorData);
      return Response.json(
        {
          error:
            errorData.error?.message ||
            "Failed to generate quiz from Gemini API",
        },
        { status: response.status }
      );
    }

    const data = await response.json();

    // Extract the text content from the response
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      return Response.json({ error: "Invalid response from Gemini API" }, { status: 500 });
    }

    const textContent = data.candidates[0].content.parts[0].text;
    let questions: MCQuestion[];

    try {
      questions = JSON.parse(textContent);
    } catch (parseError) {
      console.error("Failed to parse Gemini response:", textContent);
      return Response.json({ error: "Failed to parse quiz data" }, { status: 500 });
    }

    // Validate the structure
    if (
      !Array.isArray(questions) ||
      questions.length !== questionCount ||
      !questions.every(
        (q) =>
          typeof q.question === "string" &&
          Array.isArray(q.options) &&
          q.options.length === 4 &&
          typeof q.correctIndex === "number" &&
          q.correctIndex >= 0 &&
          q.correctIndex <= 3 &&
          typeof q.explanation === "string"
      )
    ) {
      console.error("Invalid quiz structure:", questions);
      return Response.json({ error: "Invalid quiz structure from API" }, { status: 500 });
    }

    return Response.json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error("Error generating quiz:", error);
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "An unexpected error occurred",
      },
      { status: 500 }
    );
  }
}
