import dotenv from "dotenv";
dotenv.config();

import { ChatGroq } from "@langchain/groq";
import { PromptTemplate } from "@langchain/core/prompts";
// import { StringOutputParser } from "langchain/core/output_parser";

// Create model
const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "llama-3.1-8b-instant",
  temperature: 0.7,
});

// Prompt template
const prompt = PromptTemplate.fromTemplate(
  "You are a helpful assistant. Answer this question: {question}"
);

//  Create Output Parser
// const parser = new StringOutputParser(); 

// Create chain using pipe()
const chain = prompt.pipe(model);

// Run chain
const response = await chain.invoke({
  question: "What is the future of AI in blockchain?",
});

console.log("Response from AI:", response.content);

