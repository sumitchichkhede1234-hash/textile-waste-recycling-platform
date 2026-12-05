import * as tmImage from '@teachablemachine/image';
import { useState, useEffect, useRef } from 'react';
import './TextileScanner.css';

export default function TextileScanner({ isHindi }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const modelRef = useRef(null);

  // Teachable Machine model URL: replace this with your exported model URL.
  const MODEL_URL = 'https://teachablemachine.withgoogle.com/models/c_XbQMhUX/';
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

      const predictions = await modelRef.current.predict(imageElementRef.current);
      const bestPrediction = predictions.reduce((best, current) =>
        current.probability > best.probability ? current : best
      );

      setResult({
        fabric: bestPrediction.className,
        confidence: (bestPrediction.probability * 100).toFixed(1),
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
            <span className="scanner-card-label">
              RECYCLING POTENTIAL
            </span>

            <h3>
              {result
                ? isHindi
                  ? 'प्रारंभिक आकलन'
                  : 'Preliminary Assessment'
                : isHindi
                  ? 'स्कैन की प्रतीक्षा'
                  : 'Awaiting Scan'}
            </h3>

            <p>
              {result
                ? isHindi
                  ? 'रीसाइकलिंग से पहले सामग्री की वास्तविक जाँच आवश्यक है।'
                  : 'Material verification is required before recycling.'
                : isHindi
                  ? 'स्कैन के बाद सुझाव यहाँ दिखाई देंगे।'
                  : 'Suggestions will appear here after scanning.'}
            </p>
          </div>

          <div className="scanner-result-card">
            <span className="scanner-card-label">
              RECYCLING SUGGESTION
            </span>

            <h3>
              {result
                ? isHindi
                  ? 'पुनः उपयोग / फाइबर रिकवरी'
                  : 'Reuse / Fiber Recovery'
                : '—'}
            </h3>

            <p>
              {result
                ? isHindi
                  ? 'यह मॉडल का अनुमान है। वास्तविक फाइबर संरचना की पुष्टि के लिए सामग्री की जाँच करें।'
                  : 'This is a model prediction. Verify the material to confirm its actual fiber composition.'
                : isHindi
                  ? 'उपयुक्त सुझाव यहाँ दिखाई देंगे।'
                  : 'Suitable suggestions will appear here.'}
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