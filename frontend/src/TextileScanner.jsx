import * as tmImage from '@teachablemachine/image';
import { useState, useEffect, useRef } from 'react';
import './TextileScanner.css';

const RECYCLING_GUIDE = {
  cotton: {
    title: 'Cotton',
    en: ['Recycled cotton fiber', 'Cleaning cloths / wiping rags', 'Paper products (where suitable)'],
    hi: ['रीसाइकल्ड कॉटन फाइबर', 'सफाई के कपड़े / वाइपिंग रैग', 'उपयुक्त होने पर कागज़ उत्पाद'],
    noteEn: 'Clean cotton may be suitable for fiber recovery or reuse. Mixed materials and finishes can affect recycling.',
    noteHi: 'साफ कॉटन फाइबर रिकवरी या पुनः उपयोग के लिए उपयुक्त हो सकता है। मिश्रित सामग्री और फिनिशिंग से रीसाइक्लिंग प्रभावित हो सकती है।'
  },
  polyester: {
    title: 'Polyester',
    en: ['Recycled polyester fiber (process-dependent)', 'Textile filling / stuffing', 'Reuse in suitable textile products'],
    hi: ['रीसाइकल्ड पॉलिएस्टर फाइबर (प्रक्रिया पर निर्भर)', 'टेक्सटाइल फिलिंग / स्टफिंग', 'उपयुक्त टेक्सटाइल उत्पादों में पुनः उपयोग'],
    noteEn: 'Polyester recycling depends on material purity, color, finishes and available processing facilities.',
    noteHi: 'पॉलिएस्टर रीसाइक्लिंग सामग्री की शुद्धता, रंग, फिनिश और उपलब्ध प्रोसेसिंग सुविधा पर निर्भर करती है।'
  },
  denim: {
    title: 'Denim',
    en: ['Reusable textile products', 'Insulation material (process-dependent)', 'Recovered cotton / blended fiber'],
    hi: ['पुनः उपयोग योग्य टेक्सटाइल उत्पाद', 'इन्सुलेशन सामग्री (प्रक्रिया पर निर्भर)', 'रिकवर किया गया कॉटन / मिश्रित फाइबर'],
    noteEn: 'Denim may contain cotton, elastane, dyes or trims; sorting and material checks are recommended.',
    noteHi: 'डेनिम में कॉटन, इलास्टेन, डाई या अन्य ट्रिम हो सकते हैं; छँटाई और सामग्री की जाँच करें।'
  },
  wool: {
    title: 'Wool',
    en: ['Reclaimed wool fiber', 'Textile reuse / repair', 'Insulation or felt products (process-dependent)'],
    hi: ['रीक्लेम्ड वूल फाइबर', 'टेक्सटाइल का पुनः उपयोग / मरम्मत', 'इन्सुलेशन या फेल्ट उत्पाद (प्रक्रिया पर निर्भर)'],
    noteEn: 'Wool reuse and recovery depend on cleanliness, blends and fiber condition.',
    noteHi: 'वूल का पुनः उपयोग और रिकवरी उसकी सफाई, मिश्रण और फाइबर की स्थिति पर निर्भर करती है।'
  }
};

const getRecyclingGuide = (fabricName) => {
  const normalized = String(fabricName || '').toLowerCase().replace(/[^a-z]/g, '');

  if (normalized.includes('cotton')) {
    return {
      title: 'Cotton',
      en: ['Recycled cotton fiber', 'Cleaning cloths / wiping rags', 'Paper products (where suitable)'],
      hi: ['रीसाइकल्ड कॉटन फाइबर', 'सफाई के कपड़े / वाइपिंग रैग', 'उपयुक्त होने पर कागज़ उत्पाद'],
      noteEn: 'Clean cotton may be suitable for fiber recovery or reuse. Mixed materials and finishes can affect recycling.',
      noteHi: 'साफ कॉटन फाइबर रिकवरी या पुनः उपयोग के लिए उपयुक्त हो सकता है। मिश्रित सामग्री और फिनिशिंग से रीसाइक्लिंग प्रभावित हो सकती है।'
    };
  }

  if (normalized.includes('polyester') || normalized.includes('poly')) {
    return {
      title: 'Polyester',
      en: ['Recycled polyester fiber (process-dependent)', 'Textile filling / stuffing', 'Reuse in suitable textile products'],
      hi: ['रीसाइकल्ड पॉलिएस्टर फाइबर (प्रक्रिया पर निर्भर)', 'टेक्सटाइल फिलिंग / स्टफिंग', 'उपयुक्त टेक्सटाइल उत्पादों में पुनः उपयोग'],
      noteEn: 'Polyester recycling depends on material purity, color, finishes and available processing facilities.',
      noteHi: 'पॉलिएस्टर रीसाइक्लिंग सामग्री की शुद्धता, रंग, फिनिश और उपलब्ध प्रोसेसिंग सुविधा पर निर्भर करती है।'
    };
  }

  if (normalized.includes('denim') || normalized.includes('jean')) {
    return {
      title: 'Denim',
      en: ['Reusable textile products', 'Insulation material (process-dependent)', 'Recovered cotton / blended fiber'],
      hi: ['पुनः उपयोग योग्य टेक्सटाइल उत्पाद', 'इन्सुलेशन सामग्री (प्रक्रिया पर निर्भर)', 'रिकवर किया गया कॉटन / मिश्रित फाइबर'],
      noteEn: 'Denim may contain cotton, elastane, dyes or trims; sorting and material checks are recommended.',
      noteHi: 'डेनिम में कॉटन, इलास्टेन, डाई या अन्य ट्रिम हो सकते हैं; छँटाई और सामग्री की जाँच करें।'
    };
  }

  if (normalized.includes('wool')) {
    return {
      title: 'Wool',
      en: ['Reclaimed wool fiber', 'Textile reuse / repair', 'Insulation or felt products (process-dependent)'],
      hi: ['रीक्लेम्ड वूल फाइबर', 'टेक्सटाइल का पुनः उपयोग / मरम्मत', 'इन्सुलेशन या फेल्ट उत्पाद (प्रक्रिया पर निर्भर)'],
      noteEn: 'Wool reuse and recovery depend on cleanliness, blends and fiber condition.',
      noteHi: 'वूल का पुनः उपयोग और रिकवरी उसकी सफाई, मिश्रण और फाइबर की स्थिति पर निर्भर करती है।'
    };
  }

  return {
    title: fabricName || 'Unknown fabric',
    en: ['Reuse where possible', 'Check local textile recycling options', 'Sort and verify material before processing'],
    hi: ['जहाँ संभव हो पुनः उपयोग करें', 'स्थानीय टेक्सटाइल रीसाइक्लिंग विकल्प जाँचें', 'प्रोसेसिंग से पहले सामग्री छाँटें और जाँचें'],
    noteEn: 'No specific guide matched this model label. Recommendations are general; verify the material before processing.',
    noteHi: 'मॉडल लेबल के लिए विशेष सुझाव नहीं मिले। ये सामान्य सुझाव हैं; प्रोसेसिंग से पहले सामग्री की पुष्टि करें।'
  };
};

const getConditionGuide = (fabricName, conditionName) => {
  const fabric = getRecyclingGuide(fabricName);
  const condition = String(conditionName || '').toLowerCase();
  if (/torn|damag|hole|rip|fray/.test(condition)) {
    return {
      title: 'Damaged textile',
      en: ['Sort out buttons, zippers and non-textile parts', 'Reuse as wiping cloth only if suitable and hygienic', 'If reuse is not possible, consider fiber recovery at an accepting facility'],
      hi: ['बटन, ज़िप और गैर-टेक्सटाइल हिस्से अलग करें', 'उपयुक्त और साफ होने पर वाइपिंग कपड़े के रूप में पुनः उपयोग करें', 'पुनः उपयोग संभव न हो तो स्वीकार करने वाली सुविधा में फाइबर रिकवरी देखें'],
      noteEn: 'Tears and damage are estimated from visible image features. Check material blends and contamination before recycling.',
      noteHi: 'फटना और नुकसान तस्वीर में दिखने वाले संकेतों का अनुमान है। रीसाइक्लिंग से पहले मिश्रण और गंदगी की जाँच करें।'
    };
  }
  if (/stain|dirty|soil|contaminat/.test(condition)) {
    return {
      title: 'Stained / dirty textile',
      en: ['Check and clean the textile if safe and practical', 'Reuse as wiping cloth only if suitable after cleaning', 'Sort heavily contaminated material and check local recycler acceptance'],
      hi: ['सुरक्षित और व्यावहारिक हो तो कपड़े को साफ करें', 'सफाई के बाद उपयुक्त होने पर वाइपिंग कपड़े के रूप में उपयोग करें', 'बहुत दूषित कपड़े को अलग करें और स्थानीय रीसाइक्लर से स्वीकृति जाँचें'],
      noteEn: 'The scan cannot identify chemical or biological contamination. Visual stains alone do not confirm material safety.',
      noteHi: 'स्कैन रासायनिक या जैविक दूषण की पुष्टि नहीं कर सकता। केवल दाग दिखने से सामग्री की सुरक्षा तय नहीं होती।'
    };
  }
  if (/fade|worn|old|wear/.test(condition)) {
    return {
      title: 'Faded / worn textile',
      en: ['Consider repair, patchwork or upcycling first', 'Reuse in suitable lower-appearance-demand products', 'If worn beyond reuse, check fiber recovery options'],
      hi: ['पहले मरम्मत, पैचवर्क या अपसाइक्लिंग पर विचार करें', 'कम दृश्य-गुणवत्ता की आवश्यकता वाले उत्पादों में उपयोग करें', 'पुनः उपयोग योग्य न हो तो फाइबर रिकवरी विकल्प जाँचें'],
      noteEn: 'Fading and wear are visual estimates; inspect strength and fiber composition before processing.',
      noteHi: 'फीका पड़ना और घिसाव दृश्य अनुमान हैं; प्रोसेसिंग से पहले मजबूती और फाइबर संरचना जाँचें।'
    };
  }
  return {
    ...fabric,
    title: `${fabric.title} — Good / clean condition`,
    en: ['Prioritize reuse, repair or upcycling while the textile is usable', ...fabric.en],
    hi: ['कपड़ा उपयोग योग्य हो तो पहले पुनः उपयोग, मरम्मत या अपसाइक्लिंग करें', ...fabric.hi],
    noteEn: 'The condition model estimates visible appearance, not hygiene, strength or certified fiber composition. ' + fabric.noteEn,
    noteHi: 'कंडीशन मॉडल केवल दिखाई देने वाली स्थिति का अनुमान लगाता है, स्वच्छता, मजबूती या प्रमाणित फाइबर संरचना नहीं। ' + fabric.noteHi
  };
};

export default function TextileScanner({ isHindi }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const modelRef = useRef(null);
  const conditionModelRef = useRef(null);

  // Teachable Machine model URL: replace this with your exported model URL.
  const MODEL_URL = 'https://teachablemachine.withgoogle.com/models/c_XbQMhUX/';
  const CONDITION_MODEL_URL = 'https://teachablemachine.withgoogle.com/models/8MBwJh2J2/';
  const [error, setError] = useState('');

  const uploadRef = useRef(null);
  const cameraRef = useRef(null);
  const imageElementRef = useRef(null);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];

    // Same file ko dobara select karne dena
    event.target.value = '';

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError(
        isHindi
          ? 'कृपया एक वैध तस्वीर चुनें।'
          : 'Please select a valid image file.'
      );
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError(
        isHindi
          ? 'तस्वीर का आकार 10 MB से कम होना चाहिए।'
          : 'Image size must be less than 10 MB.'
      );
      return;
    }

    const newPreview = URL.createObjectURL(file);

    setImage(file);
    setPreview(newPreview);
    setResult(false);
    setError('');
  };

  const handleScan = async () => {
    if (!image || !imageElementRef.current) {
      setError(
        isHindi
          ? 'पहले कपड़े की तस्वीर अपलोड करें या कैमरे से लें।'
          : 'Please upload or capture a textile image first.'
      );
      return;
    }

    if (MODEL_URL === 'PASTE_YOUR_TEACHABLE_MACHINE_MODEL_URL_HERE') {
      setError(
        isHindi
          ? 'पहले अपने Teachable Machine मॉडल का URL कोड में डालें।'
          : 'Please add your Teachable Machine model URL in the component first.'
      );
      return;
    }

    try {
      setError('');
      setScanning(true);
      setResult(null);

      if (!modelRef.current) {
        const modelBaseUrl = MODEL_URL.endsWith('/')
          ? MODEL_URL
          : `${MODEL_URL}/`;

        modelRef.current = await tmImage.load(
          `${modelBaseUrl}model.json`,
          `${modelBaseUrl}metadata.json`
        );
      }

      if (!conditionModelRef.current) {
        const conditionBaseUrl = CONDITION_MODEL_URL.endsWith('/')
          ? CONDITION_MODEL_URL
          : `${CONDITION_MODEL_URL}/`;
        conditionModelRef.current = await tmImage.load(
          `${conditionBaseUrl}model.json`,
          `${conditionBaseUrl}metadata.json`
        );
      }

      const predictions = await modelRef.current.predict(imageElementRef.current);
      const conditionPredictions = await conditionModelRef.current.predict(imageElementRef.current);
      const bestPrediction = predictions.reduce((best, current) =>
        current.probability > best.probability ? current : best
      );
      const bestCondition = conditionPredictions.reduce((best, current) =>
        current.probability > best.probability ? current : best
      );

      setResult({
        fabric: bestPrediction.className,
        confidence: (bestPrediction.probability * 100).toFixed(1),
        condition: bestCondition.className,
        conditionConfidence: (bestCondition.probability * 100).toFixed(1),
      });
    } catch (scanError) {
      console.error('Textile AI scan error:', scanError);
      setError(
        isHindi
          ? 'AI स्कैन नहीं हो पाया। मॉडल URL और इंटरनेट कनेक्शन जाँचें।'
          : 'AI scan failed. Check the model URL and your internet connection.'
      );
    } finally {
      setScanning(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setPreview('');
    setResult(false);
    setScanning(false);
    setError('');
  };

  return (
    <section className="scanner-section" id="ai-scanner">
      <div className="scanner-heading">
        <span className="scanner-eyebrow">
          ✦ TEXTILE INTELLIGENCE SYSTEM
        </span>

        <h2>
          {isHindi
            ? 'AI कपड़ा अपशिष्ट स्कैनर'
            : 'AI Textile Waste Scanner'}
        </h2>

        <p>
          {isHindi
            ? 'कपड़े की तस्वीर अपलोड करें या कैमरे से लें और उसकी संभावित पुनर्चक्रण श्रेणी जानें।'
            : 'Upload or capture a textile image to explore its potential recycling category.'}
        </p>
      </div>

      <div className="scanner-main">
        {/* IMAGE UPLOAD / CAMERA */}
        <div className="scanner-visual">
          <div className="scanner-top-label">
            <span className="scanner-dot"></span>
            TEXTILE IMAGE ANALYZER
          </div>

          <div className="scanner-image-area">
            {preview ? (
              <img
                src={preview}
                alt="Uploaded textile material preview"
                className="scanner-preview"
                ref={imageElementRef}
              />
            ) : (
              <div className="scanner-placeholder">
                <span className="scanner-recycle-icon">♻</span>

                <h3>
                  {isHindi
                    ? 'कपड़े की तस्वीर चुनें'
                    : 'Upload Textile Material'}
                </h3>

                <p>
                  {isHindi
                    ? 'यहाँ कपड़े की तस्वीर दिखाई देगी'
                    : 'Your textile image will appear here'}
                </p>
              </div>
            )}

            {image && !scanning && (
              <div className="scanner-image-tag">
                ✓ {isHindi ? 'तस्वीर तैयार है' : 'IMAGE READY'}
              </div>
            )}

            {scanning && (
              <>
                <div className="scanner-line"></div>

                <div className="scanner-animation">
                  {isHindi
                    ? 'विश्लेषण हो रहा है...'
                    : 'ANALYZING IMAGE...'}
                </div>
              </>
            )}
          </div>

          {/* Hidden image upload */}
          <input
            ref={uploadRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            hidden
          />

          {/* Camera capture - mobile devices may open camera */}
          <input
            ref={cameraRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageUpload}
            hidden
          />

          <div className="scanner-upload-controls">
            <button
              type="button"
              className="scanner-upload-btn"
              onClick={() => uploadRef.current?.click()}
              disabled={scanning}
            >
              {isHindi ? '📁 तस्वीर अपलोड करें' : '📁 Upload Image'}
            </button>

            <button
              type="button"
              className="scanner-upload-btn"
              onClick={() => cameraRef.current?.click()}
              disabled={scanning}
            >
              {isHindi ? '📷 कैमरे से तस्वीर लें' : '📷 Capture Photo'}
            </button>

            <button
              type="button"
              className="scanner-start-btn"
              onClick={handleScan}
              disabled={scanning || !image}
            >
              {scanning
                ? isHindi
                  ? 'विश्लेषण जारी है...'
                  : 'Analyzing...'
                : isHindi
                  ? 'स्कैन शुरू करें ↗'
                  : 'Start Scan ↗'}
            </button>

            {image && (
              <button
                type="button"
                className="scanner-reset-btn"
                onClick={handleReset}
                disabled={scanning}
              >
                {isHindi ? 'तस्वीर हटाएँ' : 'Clear Image'}
              </button>
            )}
          </div>

          {error && (
            <div className="scanner-error" role="alert">
              ⚠ {error}
            </div>
          )}
        </div>

        {/* RESULTS */}
        <div className="scanner-results">
          <div className="scanner-result-card">
            <span className="scanner-card-label">
              AI ANALYSIS
            </span>

            <h3>
              {result
                ? isHindi
                  ? 'स्कैन पूरा हुआ'
                  : 'Scan Completed'
                : scanning
                  ? isHindi
                    ? 'विश्लेषण जारी है'
                    : 'Analyzing Image'
                  : isHindi
                    ? 'विश्लेषण की प्रतीक्षा'
                    : 'Awaiting Analysis'}
            </h3>

            <p>
              {result
                ? isHindi
                  ? `मॉडल का अनुमान: ${result.fabric} (${result.confidence}% भरोसा)।`
                  : `Model prediction: ${result.fabric} (${result.confidence}% confidence).`
                : isHindi
                  ? 'तस्वीर चुनें और विश्लेषण शुरू करें।'
                  : 'Choose an image and start the scan.'}
            </p>
          </div>

          <div className="scanner-result-card">
            <span className="scanner-card-label">
              SUGGESTED CATEGORY
            </span>

            <h3>
              {result
                ? result.fabric
                : '—'}
            </h3>

            <p>
              {result
                ? isHindi
                  ? `मॉडल की अनुमानित confidence: ${result.confidence}%`
                  : `Model confidence: ${result.confidence}%`
                : isHindi
                  ? 'कपड़े की संभावित श्रेणी यहाँ दिखाई देगी।'
                  : 'Potential textile category will appear here.'}
            </p>
          </div>

          <div className="scanner-result-card">
            <span className="scanner-card-label">VISIBLE FABRIC CONDITION</span>
            <h3>{result ? result.condition : '—'}</h3>
            <p>
              {result
                ? isHindi
                  ? `कंडीशन मॉडल confidence: ${result.conditionConfidence}%`
                  : `Condition model confidence: ${result.conditionConfidence}%`
                : isHindi
                  ? 'कपड़े की दृश्य स्थिति यहाँ दिखाई देगी।'
                  : 'Visible fabric condition will appear here.'}
            </p>
          </div>

          <div className="scanner-result-card">
            <span className="scanner-card-label">MODEL CONFIDENCE</span>
            <h3>{result ? `${result.confidence}%` : '—'}</h3>

            <div
              role="progressbar"
              aria-label={isHindi ? 'मॉडल confidence' : 'Model confidence'}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={result ? Number(result.confidence) : 0}
              style={{
                height: '10px',
                width: '100%',
                background: 'rgba(100, 116, 139, 0.18)',
                borderRadius: '999px',
                overflow: 'hidden',
                margin: '12px 0 8px',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: result ? `${result.confidence}%` : '0%',
                  background: 'linear-gradient(90deg, #22c55e, #14b8a6)',
                  borderRadius: '999px',
                  transition: 'width 700ms ease',
                }}
              />
            </div>

            <p>
              {result
                ? isHindi
                  ? 'यह confidence मॉडल का अनुमान है, सामग्री की प्रमाणित पहचान नहीं।'
                  : 'This confidence is the model estimate, not a certified material identification.'
                : isHindi
                  ? 'स्कैन के बाद मॉडल confidence यहाँ दिखेगा।'
                  : 'Model confidence will appear here after scanning.'}
            </p>
          </div>

          <div className="scanner-result-card">
            <span className="scanner-card-label">SMART RECYCLING RECOMMENDATIONS</span>
            <h3>
              {result
                ? getConditionGuide(result.fabric, result.condition).title
                : isHindi
                  ? 'स्कैन की प्रतीक्षा'
                  : 'Awaiting Scan'}
            </h3>

            {result ? (
              <ul style={{ paddingLeft: '20px', margin: '12px 0', lineHeight: 1.8 }}>
                {(isHindi
                  ? getConditionGuide(result.fabric, result.condition).hi
                  : getConditionGuide(result.fabric, result.condition).en
                ).map((suggestion, index) => (
                  <li key={`${result.fabric}-${index}`}>{suggestion}</li>
                ))}
              </ul>
            ) : (
              <p>
                {isHindi
                  ? 'AI द्वारा कपड़े की श्रेणी पहचानने के बाद सुझाव यहाँ दिखाई देंगे।'
                  : 'Recommendations will appear here after the AI predicts the fabric category.'}
              </p>
            )}

            <p style={{ marginTop: '10px' }}>
              {result
                ? isHindi
                  ? getConditionGuide(result.fabric, result.condition).noteHi
                  : getConditionGuide(result.fabric, result.condition).noteEn
                : isHindi
                  ? 'कपड़े की श्रेणी और दिखाई देने वाली स्थिति के आधार पर सुझाव दिए जाएँगे।'
                  : 'Suggestions use predicted fabric type and visible condition.'}
            </p>
          </div>

          <div className="scanner-disclaimer">
            ♻{' '}
            {isHindi
              ? 'AI परिणाम तस्वीर और ट्रेनिंग डेटा पर आधारित अनुमान है, लैब टेस्ट नहीं।'
              : 'AI results are predictions based on the image and training data, not laboratory fiber testing.'}
          </div>
        </div>
      </div>
    </section>
  );
}