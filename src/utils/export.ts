import { TranscriptionResult } from '../types';

export function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
  }
  // Fallback for older browsers
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textarea);
    return Promise.resolve(successful);
  } catch (err) {
    return Promise.resolve(false);
  }
}

export function downloadAsTextFile(result: TranscriptionResult): void {
  const content = `=====================================================
LipiSetu - Bridging the Past with the Present. (ऐतिहासिक मोडी लिपी ते मराठी भाषांतर)
=====================================================
शीर्षक: ${result.title}
तारीख: ${new Date(result.timestamp).toLocaleString('mr-IN')}
विश्वासार्हता (Confidence): ${result.confidence}%
शब्दसंख्या: ${result.wordCount}
स्रोत: ${result.sourceType}

-----------------------------------------------------
[१] मोडी लिपी मूळ मजकूर (Modi Script Original):
-----------------------------------------------------
${result.modiScript || 'छायाचित्रातून विश्लेषित'}

-----------------------------------------------------
[२] देवनागरी मराठी लिप्यंतर (Devanagari Marathi Transcription):
-----------------------------------------------------
${result.devanagariScript}

-----------------------------------------------------
[३] आधुनिक मराठी सोपा अर्थ (Modern Marathi Meaning):
-----------------------------------------------------
${result.modernMarathi}

-----------------------------------------------------
[४] इंग्रजी भाषांतर व ऐतिहासिक संदर्भ (English Translation & Context):
-----------------------------------------------------
${result.englishSummary}

-----------------------------------------------------
[५] महत्त्वाच्या ऐतिहासिक संज्ञा (Historical Vocabulary):
-----------------------------------------------------
${result.archaicTermsFound.map(t => `• ${t.term}: ${t.modernMarathi} (${t.englishMeaning})`).join('\n')}

=====================================================
निर्मिती: LipiSetu | Bridging the Past with the Present. | https://lipisetu.app
=====================================================`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `LipiSetu_${result.title.replace(/\s+/g, '_')}_${result.id}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function printOrSavePdf(result: TranscriptionResult): void {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups to print/export as PDF.');
    return;
  }

  const html = `<!DOCTYPE html>
<html>
<head>
  <title>LipiSetu - ${result.title}</title>
  <style>
    body { font-family: 'Georgia', 'Noto Sans Devanagari', serif; padding: 40px; color: #222; background: #fff; line-height: 1.6; }
    .header { border-bottom: 3px double #801313; padding-bottom: 15px; margin-bottom: 25px; text-align: center; }
    h1 { margin: 0; color: #801313; font-size: 24px; }
    .subtitle { color: #555; font-size: 14px; margin-top: 5px; }
    .meta { display: flex; justify-content: space-between; font-size: 13px; color: #666; margin-bottom: 25px; border-bottom: 1px solid #ddd; padding-bottom: 10px; }
    .section { margin-bottom: 24px; padding: 15px; border-radius: 6px; background: #fdfaf5; border: 1px solid #e8dec8; }
    .section-title { font-weight: bold; font-size: 15px; color: #7f1d1d; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; }
    .modi-box { font-size: 22px; font-family: system-ui, serif; color: #1c1917; line-height: 1.8; word-break: break-word; }
    .marathi-box { font-size: 18px; color: #111; font-weight: 500; }
    .modern-box { font-size: 16px; color: #2b3a4a; }
    .english-box { font-size: 14px; color: #444; font-style: italic; }
    .glossary { margin-top: 10px; }
    .glossary-item { margin-bottom: 6px; font-size: 14px; }
    .term { font-weight: bold; color: #801313; }
    @media print {
      body { padding: 0; }
      button { display: none; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>LipiSetu | ऐतिहासिक मोडी लिपी ते मराठी भाषांतर</h1>
    <div class="subtitle">Bridging the Past with the Present. — Historical Modi Script AI & OCR Transcription System</div>
  </div>

  <div class="meta">
    <div><strong>दस्तऐवज:</strong> ${result.title}</div>
    <div><strong>दिनांक:</strong> ${new Date(result.timestamp).toLocaleDateString('mr-IN')}</div>
    <div><strong>विश्वासार्हता:</strong> ${result.confidence}%</div>
  </div>

  ${result.modiScript ? `
  <div class="section">
    <div class="section-title">१. मूळ मोडी मजकूर (Modi Script)</div>
    <div class="modi-box">${result.modiScript}</div>
  </div>
  ` : ''}

  <div class="section">
    <div class="section-title">२. देवनागरी मराठी लिप्यंतर (Devanagari Transcription)</div>
    <div class="marathi-box">${result.devanagariScript}</div>
  </div>

  <div class="section">
    <div class="section-title">३. आधुनिक मराठी सुलभ अर्थ (Modern Marathi Explanation)</div>
    <div class="modern-box">${result.modernMarathi}</div>
  </div>

  <div class="section">
    <div class="section-title">४. इंग्रजी भाषांतर (English Translation)</div>
    <div class="english-box">${result.englishSummary}</div>
  </div>

  ${result.archaicTermsFound.length > 0 ? `
  <div class="section">
    <div class="section-title">५. ऐतिहासिक दफ्तरी संज्ञा (Historical Glossary)</div>
    <div class="glossary">
      ${result.archaicTermsFound.map(t => `<div class="glossary-item"><span class="term">${t.term}:</span> ${t.modernMarathi} &mdash; <em>${t.englishMeaning}</em></div>`).join('')}
    </div>
  </div>
  ` : ''}

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 300);
    };
  </script>
</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

