import client from "../config/openai.js";

export const generateResponse = async (messages) => {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-5.5",

      max_completion_tokens: 600,

      messages,
    });

    const answer = response.choices[0].message.content;

    // Run Loop Engineering
    return await improveIfNeeded(messages, answer);
  } catch (error) {
    console.error(error);

    throw new Error("OpenAI API Error");
  }
};

async function improveIfNeeded(messages, answer) {
  const needsImprovement =
    answer.length < 180 ||
    !answer.includes("```") ||
    !answer.includes("Example");

  if (!needsImprovement) {
    return answer;
  }

  const improvePrompt = [
    ...messages,

    {
      role: "assistant",
      content: answer,
    },

    {
      role: "user",
      content: `
Improve your previous answer.

Rules:

1. Keep the same persona.

2. Explain in beginner-friendly language.

3. Include one analogy.

4. Include one practical example.

5. Include one code snippet if relevant.

6. Mention one common mistake.

7. End with one practical tip.

Keep it under 300 words.
`,
    },
  ];

  const improved = await client.chat.completions.create({
    model: "gpt-5.5",

    max_completion_tokens: 700,

    messages: improvePrompt,
  });

  return improved.choices[0].message.content;
}
