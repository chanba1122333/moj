const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config({ path: ".env.local" });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function run() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hello");
    console.log("Success:", result.response.text());
  } catch (error) {
    console.error("Error with gemini-1.5-flash:");
    console.error(error.message);
  }

  try {
    const models = await genAI.getModels();
    console.log("Available models:");
    models.forEach(m => console.log(m.name));
  } catch (error) {
    console.error("Error listing models:", error.message);
  }
}

run();
