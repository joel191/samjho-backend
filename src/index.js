import express from "express";
import cors from "cors";

const app = express();
function looksLikeCode(text) {
  const codePatterns = [
    /for\s*\(/,          // for(...)
    /while\s*\(/,        // while(...)
    /if\s*\(/,           // if(...)
    /else\s*\{/,         // else {
    /\{[\s\S]*\}/,       // { ... }
    /;\s*$/,             // line ending with ;
    /def\s+\w+\s*\(/,    // Python function
    /print\s*\(/,        // print(
    /console\.log\s*\(/,// console.log(
    /=\s*.+;/,           // assignment ending with ;
  ];

  return codePatterns.some((pattern) => pattern.test(text));
}

function getTemplateExplanation(content, language) {
  const text = content.toLowerCase();

  // ================= PHYSICS =================
  if (text.includes("force")) {
    return language === "hi"
      ? `यह व्याख्या आपको शांति से समझने में मदद करने के लिए है।

बल का अर्थ होता है धक्का या खींच।

जब आप दरवाज़ा धक्का देते हैं, वह बल है।
जब पृथ्वी चीज़ों को नीचे खींचती है, वह भी बल है।

बल से:
• वस्तु चल सकती है
• गति बदल सकती है
• दिशा बदल सकती है

अभी सूत्र याद करने की ज़रूरत नहीं है।`
      : `This explanation is meant to help you understand calmly.

Force means a push or a pull.

When you push a door, you apply force.
When gravity pulls objects down, that is also force.

Force can:
• Make an object move
• Change speed
• Change direction

No need to memorise formulas yet.`;
  }

  // ================= MATHEMATICS =================
  if (text.includes("algebra")) {
    return language === "hi"
      ? `बीजगणित में हम संख्याओं को अक्षरों से दर्शाते हैं।

x या y का अर्थ होता है कोई अज्ञात संख्या।
यह शुरुआत में भ्रमित कर सकता है।

धीरे-धीरे समझना बिल्कुल ठीक है।`
      : `Algebra uses letters to represent numbers.

x or y means an unknown number.
Feeling confused at first is normal.

We will take it step by step.`;
  }

  if (text.includes("fraction")) {
    return language === "hi"
      ? `भिन्न का मतलब होता है किसी चीज़ का हिस्सा।

अगर पिज़्ज़ा को 4 भागों में बाँटें,
तो हर भाग 1/4 होता है।

समझना ज़्यादा ज़रूरी है, याद करना नहीं।`
      : `A fraction means a part of a whole.

If a pizza is divided into 4 equal parts,
each part is 1/4.

Understanding the idea is more important than memorising.`;
  }

  // ================= CHEMISTRY =================
  if (text.includes("atom")) {
    return language === "hi"
      ? `परमाणु पदार्थ की सबसे छोटी इकाई है।

आपके चारों ओर की हर चीज़ परमाणुओं से बनी है।
अभी उनके भाग याद करने की ज़रूरत नहीं है।

पहले यह विचार समझिए।`
      : `An atom is the smallest unit of matter.

Everything around you is made of atoms.
No need to memorise parts right now.

Understanding the idea is enough.`;
  }

  // ================= BIOLOGY =================
  if (text.includes("photosynthesis")) {
    return language === "hi"
      ? `प्रकाश संश्लेषण वह प्रक्रिया है जिससे पौधे भोजन बनाते हैं।

पौधों को चाहिए:
• सूर्य का प्रकाश
• पानी
• कार्बन डाइऑक्साइड

धीरे-धीरे चरण समझेंगे।`
      : `Photosynthesis is how plants make food.

Plants need:
• Sunlight
• Water
• Carbon dioxide

We will understand steps slowly.`;
  }

  // ================= ENGLISH =================
  if (text.includes("grammar")) {
    return language === "hi"
      ? `व्याकरण भाषा को साफ़ और स्पष्ट बनाता है।

गलतियाँ करना सीखने का हिस्सा है।
हर अच्छा लेखक पहले गलतियाँ करता है।

समझ पर ध्यान दें, पूर्णता पर नहीं।`
      : `Grammar helps us communicate clearly.

Making mistakes is part of learning.
Every good writer made mistakes first.

Focus on understanding, not perfection.`;
  }

  if (text.includes("essay")) {
    return language === "hi"
      ? `निबंध लिखना विचार व्यक्त करने का तरीका है।

पहले सोचें:
• विषय क्या है
• मुख्य विचार क्या है

शब्द बाद में आएँगे।`
      : `An essay is a way to express ideas.

First think about:
• The topic
• The main idea

Words will come later.`;
  }

  // ================= SOCIAL SCIENCE =================
  if (text.includes("democracy")) {
    return language === "hi"
      ? `लोकतंत्र में जनता की भूमिका सबसे महत्वपूर्ण होती है।

लोग अपने प्रतिनिधि चुनते हैं।
अभी परिभाषा याद करने की ज़रूरत नहीं है।

विचार समझना काफ़ी है।`
      : `Democracy means people have a role in governance.

People choose their representatives.
Understanding the idea matters more than definitions.`;
  }

  // ================= COMPUTER SCIENCE (THEORY) =================
  if (text.includes("algorithm")) {
    return language === "hi"
      ? `एल्गोरिदम किसी समस्या को हल करने के चरण होते हैं।

जैसे खाना बनाने की विधि।
कंप्यूटर को भी ऐसे ही निर्देश चाहिए।

समझना ही पहला कदम है।`
      : `An algorithm is a step-by-step way to solve a problem.

Like a recipe for cooking.
Computers also need clear steps.

Understanding comes first.`;
  }

  // ================= FALLBACK =================
  return null;
}



function looksLikeCheating(text) {
  return (
    text.toLowerCase().includes("answer sheet") ||
    text.toLowerCase().includes("question paper") ||
    text.toLowerCase().includes("exam answer") ||
    text.toLowerCase().includes("write full answer")
  );
}

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Samjho backend is running 🌱");
});

app.post("/api/explain", (req, res) => {
  const { content, language } = req.body;
  const template = getTemplateExplanation(content, language);
if (template) {
  return res.json({
    explanation: template,
    mode: "study",
  });
}


  if (looksLikeCheating(content)) {
  return res.json({
    explanation: language === "hi"
      ? `
मैं आपकी मदद करना चाहता हूँ, लेकिन परीक्षा में सीधे उत्तर देना सही नहीं है।

मैं आपको यह समझा सकता हूँ कि इस विषय को कैसे समझें,
ताकि आप खुद उत्तर लिख सकें।
`
      : `
I want to help you, but giving direct exam answers is not the right way.

I can explain the concept step by step,
so you can write the answer confidently on your own.
`,
    mode: "study",
  });
}


  // CODE MODE
  if (looksLikeCode(content)) {
    const lines = content.split("\n");

    let explanation = language === "hi"
      ? "कोई बात नहीं अगर कोड डरावना लग रहा है। आइए इसे लाइन-दर-लाइन समझते हैं।\n\n"
      : "It’s okay if code feels confusing. Let’s understand it line by line.\n\n";

    lines.forEach((line, index) => {
      if (!line.trim()) return;

      explanation += language === "hi"
        ? `लाइन ${index + 1}: ${line}\n→ यह लाइन कंप्यूटर को एक निर्देश देती है।\n→ इसका उपयोग तब किया जाता है जब हमें यह काम करना हो।\n→ शुरुआती लोग यहाँ गलती कर सकते हैं।\n\n`
        : `Line ${index + 1}: ${line}\n→ This line gives an instruction to the computer.\n→ We use this when we want to perform a specific task.\n→ Beginners often make mistakes here.\n\n`;
    });

    explanation += language === "hi"
      ? "अगर चाहें, तो मैं इसे और आसान तरीके से भी समझा सकता हूँ।"
      : "If you want, I can explain this in an even simpler way.";

    return res.json({ explanation,mode: "code", });
  }

  // NORMAL STUDY MODE
  let explanation = language === "hi"
    ? `
कोई बात नहीं अगर यह थोड़ा कठिन लग रहा है।
आइए इसे शांति से समझते हैं।

आपका सवाल:
"${content}"

यह एक अभ्यास उत्तर है।
`
    : `
It’s okay if this feels confusing.
Let’s understand it calmly.

You asked:
"${content}"

This is a mock explanation.
`;

  res.json({ explanation, mode: "study" });
});



app.post("/api/doubt", (req, res) => {
  const { doubtType, language } = req.body;

  let response = "";

  if (language === "hi") {
    if (doubtType === "simpler") {
      response = `
कोई चिंता की बात नहीं।
मैं इसे और भी आसान शब्दों में समझाता हूँ।

धीरे-धीरे समझना बिल्कुल ठीक है।
`;
    } else if (doubtType === "why") {
      response = `
यह बहुत अच्छा सवाल है।
"क्यों" समझना सीखने का सबसे अच्छा तरीका है।

आइए कारण को शांति से समझते हैं।
`;
    } else {
      response = `
अगर अभी भी भ्रम है, तो कोई बात नहीं।
बहुत से छात्र ऐसा महसूस करते हैं।

आइए बिल्कुल मूल बात से शुरू करते हैं।
`;
    }
  } else {
    if (doubtType === "simpler") {
      response = `
No problem at all.
Let me explain this in even simpler words.

We will go step by step.
`;
    } else if (doubtType === "why") {
      response = `
That’s a very good question.
Understanding "why" helps you learn deeply.

Let’s look at the reason calmly.
`;
    } else {
      response = `
It’s completely okay to still feel confused.
Many students feel this way.

Let’s slow down and start from the basics.
`;
    }
  }

  res.json({
    explanation: response,
  });
});



app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
});
