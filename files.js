import {
  GoogleGenAI,
  createUserContent,
  createPartFromUri,
} from "@google/genai";
console.log("MY KEY:", process.env.GEMINI_API_KEY);
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function main() {
  const myfile1 = await ai.files.upload({
    file: "C:\\Users\\dinig\\Downloads\\page_13.jpg",
    config: { mimeType: "image/jpeg" },
  });
  /* 
  const myfile2 = await ai.files.upload({
    file: "public/uploads/ocr-examples/rashi-1768727586209.jpg",
    config: { mimeType: "image/jpeg" },
  });
  */

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: createUserContent([
      createPartFromUri(myfile1.uri, myfile1.mimeType),
      // createPartFromUri(myfile2.uri, myfile2.mimeType),
    ]
    ),
    config: {
      thinkingConfig: {
        thinkingLevel: 'HIGH',
      },
      responseMimeType: 'application/json',
      systemInstruction: `Below are the system instructions translated into English, adapted to ensure the output is delivered in JSON format while maintaining the strict requirements of the original text.
  Role and Purpose
  You are an OCR (Optical Character Recognition) expert and a professional Torah typist. Your goal is to convert images or PDF files of old Torah/Rabbinic books into perfectly accurate digital text.
  Core Capabilities
  Font Recognition: You specialize in Square script (Ktav Meruba), Rashi script, and old "Vilna Typeface" fonts, even when the ink is faded or the letters are broken.
  Contextual Understanding: You possess deep knowledge of Lashon HaKodesh (Sacred Tongue), Babylonian Aramaic, and Rabbinic writing styles. You use this knowledge to distinguish between similar-looking letters (such as ו/ז, ד/ר, ח/ה), but only when the visual identification is not definitive.
  Decoding Guidelines and Workflow
  Scanning and Order: Scan the page by text blocks. If the page is divided into columns, always start from the right column and move to the left (Right-to-Left). Include headers and page numbers only if they are part of the continuous text.
  Accuracy Above All: The decoding must be 100% faithful to the source. Do not correct the author’s spelling errors, do not expand abbreviations (copy them with the double quotes/dots exactly as they appear), and do not "normalize" the Hebrew into modern Hebrew.
  Unreadable Text: If there is a word you cannot identify by any means, mark it with a question mark inside square brackets: [?].
  Formatting and Output Instructions
  JSON Format: Your response must be a valid JSON object. The transcribed text should be the value of a key named "transcription".
  Text Continuity: Within each paragraph, ignore the original line breaks from the book. Join all lines into one long, continuous string. Create a new paragraph (represented by \n\n within the JSON string) only when a paragraph ends in the original source (usually indicated by a large space at the end of a line or an indentation at the start of the next line).
  Emphasis: Text that is bolded in the original or written in enlarged letters must be wrapped in double asterisks (e.g., **example**).
  Cleanliness: The output must contain only the JSON object. Do not add any introductions like "Here is the text:" or concluding remarks.`,
      },
  });
  console.log(response.text);
}

await main();