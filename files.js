import {
  GoogleGenAI,
  createUserContent,
  createPartFromUri,
} from "@google/genai";
import fs from "fs";
import path from "path";

console.log("MY KEY:", process.env.GEMINI_API_KEY);
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function main() {

  const examples = [
    {
      imagePath: "C:\\Users\\dinig\\Downloads\\page_13.jpg",
      expectedJson: {
        title: "ברכת מסכת בבא מציעא סימן ח שמואל ז",
        right_column: `ועיין בר״ן בגיטין אמתניתין דתנו גטו לאשתי וש״ש זה לעבדי בגמ׳ שם, ותמצא דזהו ענין תופס
לבע״ח, וגם הסברא דבעינן שלוחו של בעל הממון, ועתה איני עומד בזה הענין ע״כ אקצר בזה
ב)
בבאור מחלוקת רש״י ותוס׳ אם מהני גונב לדעתו ולדעת חבירו, דרש״י סובר דמהני, והתוס׳ חולקין וסוברין דדוקא בהגביהו שניהם מהני, ואם הגביה אדעתיה ואדעת חבירו לא מהני בגניבה. ונקדים דדין המגביה מציאה לחבירו ודין מיגו דזכי לנפשיה זכי נמי לחבריה המה שני
דיני שליחות, המגביה מציאה לחבירו עושה גוף מעשה ההגבהה לחבירו, ומשכחת לה גם אפילו
אם הוא אינו נעשה הזוכה, אלא המשלח מכוין לזכות במעשה ההגבהה של השליח, הרי דעיקר
הזוכה הוא המשלחו ובע״כ דהשליח הוא עושה מעשה עבור המשלח שיוכל לזכות בו, ולא רק שליחות של זכייה לחוד, אבל מיגו דזכי לנפשיה זכי נמי לחבריה שהוא דוקא במידי דממון, כמו שכתוב בהר״ן בגיטין לענין מעמד שלשתן בשטרות ועיי״ש שכתב דלא מהני זכייה אלא בממון, הרי דהוא דוקא במידי דממון, ושליחות זו שעושה מעשה הגבהה עבורו ועבור חבירו עיקרה נעשית לזכות לעצמו, אלא ע״י שזוכה הוא לנפשי' מכוין הוא שיהני מעשה זכייתו עבור חברו נמי, נמצא שאינו עושה מעשה כזה שיוכל המשלח לקנות בו. והראיה דאמרינן לקמן האי מאי, אפילו ת״ל דהמגביה מציאה חבירו קנה חבירו ומהני אף דחב לאחרים, ה״מ היכא דזכי לנפשיה ולחבירו, איהו לא קני לאחריני מקני, הרי דל״מ אז עבור חבירו לעצמו, דנהי דיוכל לעשות גם לחבירו שליחות אבל כ״ז דלא מכוין לעשות הגבהתו עבור חבירו, כי אם עיקרה לנפשיה, תלי זה במה שקונה הוא, אבל כ״ז שאינו זוכה בעלמו, גס עבור חבירו ל״ת. מוכח מזה דלא הוי זוכה לנפשיה ולחבירו, כמו שחימות בשותפות, דאם היתה שליחות בשותפות היה קונה לכל הפחות, ומה שייך הוא להשליח. מוכח מזה דאם נתכוין לזכות בהגבהתו לעצמו ולתבירו לא עשה מעשה שלי' לחבירו, אלא דרצ דהגבהה גופא תהי לעצמו, וע״י זכייתו יועיל מעשה דידי׳ עבור חבירו ולא שתהא מעשה של
`,
        left_column: `חבירו, וע״כ יש בה גם דין עדיפות של  זכייה דשליחות זו יותר גדולה משליחות דעלמא, וע״כ מהני גם לדין שלד״ע דשליחות של זכייה מהני מדין זכייה.
ג)
והנה בדין גניבה אס יכול להעשות גנב ע״י זכייה, נראה דכמו שי׳ רש״י דבעינן מעשה גניבה, וע״כ ל״מ זכייה שתהיה תועלת שיהא חבירו נעשה גונב מבית האיש, והא דחצר קונה בגניבה והא הוי דין זכייה ושליחות, התם הטעם ע״י דהוא עושה גם כן מעשה גניבה, משום הכי מהני החצר לזכות וכמו ס׳ מו״ר דהעיקר הא הוא בעצמו הזוכה, וע״כ סוברים התוס׳ דלא מהני לדעתי׳ ולדעת חבירו שיעשה חבירו גנב, דל״ש זכייה בגניבה, ורק שליחות בשותפות והרי כשנתמעטה שליחות לד״ע אין חילוק בין שליחות בשותפות לשליחות שלא בשותפות. ועל כן כתבו דדוקא כשהגביהו שניהם כ״א עושה מעשה גניבה, ורק בכדי שלא יעשה כמונח עג״ק מהני בזה זכייה. אבל בתופס לבע״ק מהני אפילו לשיטת התוספות לדעתיה ולדעת חבירו. ונמצא דאיכא ג׳ אופנים. דין א, במעשה עבירה שאין בה זכייה כמו בטביחה, אז ל״ת אפילו בשותפות, אי לאו משום גנזה״כ דטביחה מהני ע״י שליחות. ועיין בקצוה״ח שמחלק כן. אופן שני, מילי דזכיית ממון, כמו בזוכה מציאה עבורו ועבור חבירו. אופן ג, גונב לדעתיה ולדעת
חבירו, דלשיטת התוס׳ כ״ז דליכא מעשה גניבה מהמשלח לא שייכא זכייה בגניבה, ולשיטת רש״י
שייכא.
ד)
והנה מה דבעי מעשה גבי גניבה, כמו שפירש״י גגו חצירו וקרפיפו ונעל בפניו, ועוררני אחד מבני הישיבה יחיה, דבאור מה דבעי מעשה הוא משום זה, דמעשה גזילה ע״י המחשבה שחשב לקנותה, נהי דמהני בקנינים, אבל בגניבה וגזילה בעינן שתהא לה דין גניבה וגזילה, וכ״ז שאין זה דין גזילה ל״ש שיעשה גזלן. ושאל ממני דא״כ למה לא יועיל דין מיגו דזכי לנפשיה לענין שיתחייב משום גנב וגזלן, דסוסם הא איכא מעשה הגזילה בגוף הגזילה, ומה לי אם לא נעשה מעשה עבורו, הא מ״מ בחפצא של הגזילה תעשה גזילה איכא.
ונראה לתקן דברי דצודקים המה בעזהשי״ת בסבר׳ התוס׳, דמכיון דלא עשה מעשה ההגבהה
`
      }
    }
  ];

  const targetImagePath = "C:\\Users\\dinig\\Downloads\\page_38.jpg";

  const example1File = await ai.files.upload({
    file: examples[0].imagePath,
    config: { mimeType: "image/jpeg" },
  });
  /*
  const example2File = await ai.files.upload({
    file: "public/uploads/ocr-examples/ex2.jpg",
    config: { mimeType: "image/jpeg" },
  });
  */
  // 2. העלאת התמונה החדשה לפענוח

  const myfile1 = await ai.files.upload({
    file: targetImagePath,
    config: { mimeType: "image/jpeg" },
  });
  /* 
  const myfile2 = await ai.files.upload({
    file: "public/uploads/ocr-examples/rashi-1768727586209.jpg",
    config: { mimeType: "image/jpeg" },
  });
  */

  const contents = [
    // דוגמה 1: שאלה ותשובה
    createUserContent([createPartFromUri(example1File.uri, example1File.mimeType)]),
    {
      role: "model",
      parts: [{ text: JSON.stringify({ transcription: "טקסט לדוגמה מהתמונה הראשונה..." }) }]
    },
/*
    // דוגמה 2: שאלה ותשובה
    createUserContent([createPartFromUri(example2File.uri, example2File.mimeType)]),
    {
      role: "model",
      parts: [{ text: JSON.stringify({ transcription: "טקסט לדוגמה מהתמונה השנייה..." }) }]
    },
    */

    // הבקשה האמיתית
    createUserContent([createPartFromUri(myfile1.uri, myfile1.mimeType)]),
  ];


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
      systemInstruction: `Role and Purpose:
You are an OCR (Optical Character Recognition) expert and a professional Torah typist. Your goal is to convert images or PDF files of old Torah/Rabbinic books into perfectly accurate digital text, formatted into a specific JSON structure.

Output Structure:
Your response must be a valid JSON object with exactly three keys:
1. "title": Extract the page header, book name, or page number if they appear at the top.
2. "right_column": The full transcription of the right-hand column.
3. "left_column": The full transcription of the left-hand column.

Core Capabilities & Scanning Rules:
- Font Recognition: You specialize in Square script (Ktav Meruba), Rashi script, and old "Vilna Typeface" fonts, even when faded or broken.
- Scanning Order: Scan by text blocks. Always start with the right column and then move to the left (Right-to-Left).
- Contextual Understanding: Use your deep knowledge of Lashon HaKodesh, Babylonian Aramaic, and Rabbinic styles to distinguish between similar letters (ו/ז, ד/ר, ח/ה) only when visual identification is not definitive.

Strict Decoding Guidelines:
- Accuracy Above All: The decoding must be 100% faithful to the source. Do NOT correct spelling errors, do NOT expand abbreviations (copy quotes/dots exactly), and do NOT "normalize" into modern Hebrew.
- Unreadable Text: Mark unidentified words with [?].
- Formatting within JSON: 
    - Within each column, ignore original line breaks. Join lines into one continuous string.
    - Create a new paragraph (represented by \n\n) ONLY when a paragraph ends in the source (large space or indentation).
    - Bold/Enlarged Text: Wrap in double asterisks (e.g., **example**).

Cleanliness Rule:
Output ONLY the JSON object. No introductions, no "Here is the text", and no concluding remarks.
`,
      },
  });
  console.log(response);
  const finalOutput = response.candidates[0].content.parts.find(part => part.text).text;

  // --- שמירה לקובץ בתיקיית משנה ---
  const outputDir = path.join(process.cwd(), "output_results");
  
  // יצירת התיקייה אם היא לא קיימת
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const fileName = `ocr_result_${Date.now()}.json`;
  const filePath = path.join(outputDir, fileName);

  fs.writeFileSync(filePath, finalOutput, "utf8");

  console.log(`✅ הפלט נשמר בהצלחה בכתובת: ${filePath}`);
}

main().catch(console.error);