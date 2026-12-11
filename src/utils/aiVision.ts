import { TranscriptionResult, ArchaicTerm, LineBreakdown } from '../types';
import { findArchaicTermsInText } from '../data/modiKnowledge';

export const DEFAULT_GEMINI_KEY = '';

function splitDocumentLines(text: string): string[] {
  return (text || '')
    .replace(/\r\n?/g, '\n')
    .split(/\n|[।॥\n]+/)
    .map(line => line.trim())
    .filter(Boolean);
}

function normalizeLineBreakdown(
  parsedLines: unknown,
  modiScript: string,
  devanagariScript: string
): LineBreakdown[] {
  const returned = Array.isArray(parsedLines)
    ? parsedLines as Array<Record<string, unknown>>
    : [];
  let sourceLines = splitDocumentLines(devanagariScript);
  let modiLines = splitDocumentLines(modiScript);

  if (sourceLines.length <= 1 && returned.length > 1) {
    const returnedDevanagari = returned
      .map(item => String(item.devanagari || '').trim())
      .filter(Boolean);
    if (returnedDevanagari.length === returned.length) {
      sourceLines = returnedDevanagari;
    }
  }

  return sourceLines.map((sourceDevanagari, index) => {
    const byNumber = returned.find(item =>
      Number(item.lineNo) === index + 1
    );
    const returnedLine = byNumber || returned[index];
    const devanagari = String(returnedLine?.devanagari || sourceDevanagari).trim();
    const modernMarathi = String(returnedLine?.modernMarathi || '').trim();
    const english = String(returnedLine?.english || '').trim();

    return {
      lineNo: index + 1,
      modi: String(returnedLine?.modi || modiLines[index] || '').trim(),
      devanagari,
      modernMarathi: modernMarathi || devanagari,
      english
    };
  });
}

export async function convertImageUrlToBase64(url: string): Promise<{ base64: string; mimeType: string }> {
  if (url.startsWith('data:')) {
    const parts = url.split(',');
    const match = url.match(/data:([^;]+);/);
    const mimeType = match ? match[1] : 'image/jpeg';
    return { base64: parts[1], mimeType };
  }

  const response = await fetch(url);
  const blob = await response.blob();
  const mimeType = blob.type || (url.endsWith('.svg') ? 'image/svg+xml' : 'image/jpeg');

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      const base64 = dataUrl.split(',')[1];
      resolve({ base64, mimeType });
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export async function transcribeWithGeminiVision(
  imageDataOrUrl: string,
  apiKey: string = DEFAULT_GEMINI_KEY,
  onProgress?: (msg: string) => void
): Promise<TranscriptionResult> {
  const activeKey = apiKey.trim();
  if (!activeKey) {
    throw new Error('Gemini API key is required for AI Vision transcription.');
  }
  const startedAt = Date.now();

  if (onProgress) {
    onProgress('Gemini 3.5 Flash Vision AI सह मोडी हस्तलिखितांचे सूक्ष्म विश्लेषण सुरू आहे...');
  }

  const { base64, mimeType } = await convertImageUrlToBase64(imageDataOrUrl);

  const prompt = `You are a world-renowned historian, paleographer of Modi lipi (मोडी लिपी), and expert archivist of the Maratha Empire (Peshwa Daftar, Tanjore Saraswathi Mahal, Pune archives).

Carefully examine this historical Modi manuscript image. Read the cursive Modi text, transcribe it, translate it into modern clear Marathi, and extract all administrative and legal details.
Do not merge, omit, summarize, or combine any written line. Preserve every visible line in reading order.
The "lines" array must contain exactly one entry for every handwritten/printed line. If the image has 12 lines, return 12 line objects; do not leave an extra or missing line.
For each line, provide a literal Devanagari transcription first, then a clear line-level modern Marathi meaning and accurate English meaning. Preserve seals, punctuation, numbers, names, village names, and dates exactly.
Never invent text that is not visible. When uncertain about a word, mark it clearly as "[अनिश्चित]" rather than guessing.
Respond once and keep the complete result compact.

Return a valid, pure JSON object ONLY (strictly no markdown ticks, no \`\`\`json, just pure raw JSON) with this exact schema:
{
  "title": "दस्तऐवजाचे समर्पक व ऐतिहासिक शीर्षक (उदा. छत्रपतींचे आज्ञापत्र / वतन इनाम सनद / महजर निकालपत्र)",
  "documentCategory": "सनद / फर्मान / खलिता / महजर / ७-१२ / सावकारी खत / खाजगी पत्र",
  "era": "शिवकाळ (१७ वे शतक) / पेशवेकाळ (१८ वे शतक) / उत्तर मराठा काळ (१९ वे शतक)",
  "modiScript": "मूळ मोडी लिपीतील मजकूर (Modi Unicode characters or cursive representation)",
  "devanagariScript": "अचूक व शुद्ध देवनागरी मराठी लिप्यंतर (Exact Devanagari Marathi transcription of the Modi lines)",
  "modernMarathi": "सुलभ, स्पष्ट, विस्तृत आणि ओघवते आधुनिक मराठी भाषांतर (Paragraph by paragraph clear modern Marathi explanation detailing what the document commands or grants)",
  "englishSummary": "Detailed English translation, historical background, legal status, and administrative significance for researchers.",
  "detailedAnalysis": "दस्तऐवजाचे ऐतिहासिक व कायदेशीर विश्लेषण (कागद, शाई, राजमुद्रा, हक्क, वतनदार आणि सामाजिक संदर्भ)",
  "confidence": 99.2,
  "lines": [
    {
      "lineNo": 1,
      "modi": "ओळ १ मोडी मजकूर",
      "devanagari": "ओळ १ देवनागरी",
      "modernMarathi": "ओळ १ चा सुलभ आधुनिक अर्थ",
      "english": "Line 1 English meaning"
    }
  ],
  "entities": {
    "people": ["उल्लेखित व्यक्ती, सरदार, अधिकारी (उदा. पाटील, कुलकर्णी, चिटणीस, किल्लेदार, वतनदार)"],
    "places": ["गावे, किल्ले, नद्या, शिवार, परगणा"],
    "dates": ["कालगणना, शक, सुहूर सन किंवा ऐतिहासिक तारीख"],
    "amounts": ["जमीन क्षेत्रफळ (चावर, बिघा, गुंठा) किंवा कर/चलन (होन, रुपये, टका, चौथाई)"],
    "seals": ["मुद्रा, मोर्तब किंवा शिक्के (उदा. प्रतिपच्चंद्रलेखेव राजमुद्रा, मोर्तब सूद)"]
  },
  "words": [
    {
      "modi": "मोडी शब्द",
      "devanagari": "देवनागरी",
      "modern": "आधुनिक अर्थ",
      "grammaticalNote": "दफ्तरी / महसूल संज्ञा"
    }
  ]
}`;


  const models = ['gemini-3.5-flash', 'gemini-3-flash-preview', 'gemini-flash-latest'];
  let lastError = null;

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${activeKey}`;

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inlineData: {
                    mimeType: mimeType,
                    data: base64
                  }
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: 'application/json',
            candidateCount: 1,
            maxOutputTokens: 8192
          }
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API Status ${response.status}`);
      }

      const data = await response.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error('Empty response from model');

      let parsed: any;
      try {
        parsed = JSON.parse(rawText.replace(/```json|```/g, '').trim());
      } catch (parseErr) {
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[0]);
        } else {
          throw parseErr;
        }
      }

      const archaic = findArchaicTermsInText(parsed.devanagariScript || '');
      const modiScript = parsed.modiScript || '';
      const devanagariScript = parsed.devanagariScript || '';
      const lineBreakdown = normalizeLineBreakdown(
        parsed.lines,
        modiScript,
        devanagariScript
      );

      return {
        id: 'tx_gemini_' + Date.now(),
        timestamp: Date.now(),
        title: parsed.title || 'मोडी हस्तलिखित AI विश्लेषण',
        sourceType: 'image',
        originalInput: imageDataOrUrl,
        modiScript,
        devanagariScript,
        modernMarathi: parsed.modernMarathi || '',
        englishSummary: parsed.englishSummary || '',
        detailedAnalysis: parsed.detailedAnalysis || '',
        documentCategory: parsed.documentCategory || 'ऐतिहासिक मोडी दस्तऐवज',
        confidence: parsed.confidence || 98.9,
        processingTimeMs: Date.now() - startedAt,
        wordCount: (parsed.devanagariScript || '').split(' ').filter(Boolean).length,
        archaicTermsFound: archaic,
        lineBreakdown,
        wordBreakdown: parsed.words || [],
        entities: parsed.entities || { people: [], places: [], dates: [], amounts: [], seals: [] },
        notes: `${parsed.era || 'ऐतिहासिक दस्तऐवज'} - Gemini 3.5 Flash Vision AI द्वारे प्रमाणित`,
        isFavorite: false,
        tags: [parsed.documentCategory || 'मोडी दस्तऐवज', 'AI Vision (Gemini 3.5)'],
        engineUsed: 'ai-vision'
      };
    } catch (err) {
      lastError = err;
      console.warn(`Model ${model} failed, trying next...`, err);
    }
  }

  throw lastError || new Error('सर्व AI मॉडेल्सशी संपर्क साधण्यात त्रुटी आली.');
}
