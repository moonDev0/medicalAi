import { ChatOpenAI } from "@langchain/openai";

// export const getLLMResponse = async (prompt) => {
//   const model = new ChatOpenAI({
//     openAIApiKey:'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',
//     configuration: {
//       baseURL: "https://openrouter.ai/api/v1",
//     },
//     modelName: "mistralai/mistral-7b-instruct",
//     temperature: 0.7,
//   });

//   const res = await model.invoke(prompt);
//   return res.content;
// };

// export const getLLMResponse = async (prompt) => {
//     const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
//       method: "POST",
//       headers: {
//         "Authorization": `Bearer ${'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'}`,
//         "Content-Type": "application/json",
//         "HTTP-Referer": "http://localhost:3000", // for free-tier required headers
//         "X-Title": "langchain-openrouter-chatbot"
//       },
//       body: JSON.stringify({
//         model: "mistralai/mistral-7b-instruct",
//         messages: [{ role: "user", content: prompt }],
//       }),
//     });
  
//     const data = await res.json();
//     return data.choices?.[0]?.message?.content || "No response";
//   };


export const getLLMResponse = async (prompt) => {
  const res = await fetch("http://127.0.0.1:11434/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama3",   // or "mistral", "gemma", etc. if installed
      prompt: prompt,
      stream: false      // disable streaming for cleaner JSON
    }),
  });

  const data = await res.json();
  return data.response || "No response";
};

  