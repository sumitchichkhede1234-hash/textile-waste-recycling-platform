
export default function TextileGallery({ isHindi, onStartExchange }) {
  return (
    <section className="textile-gallery-section" id="textile-recycling">
      <div className="section-heading">
        <span className="section-eyebrow">
          {isHindi
            ? 'कपड़ा अपशिष्ट पुनर्चक्रण'
            : 'TEXTILE WASTE RECYCLING'}
        </span>

        <h2>
          {isHindi
            ? 'कचरे से नए संसाधनों तक'
            : 'From Textile Waste to New Resources'}
        </h2>

        <p>
          {isHindi
            ? 'कपड़े के कचरे को पहचानें, पुनः उपयोग करें और टिकाऊ भविष्य बनाएँ।'
            : 'Discover textile waste, explore recycling possibilities and build a sustainable future.'}
        </p>
      </div>

      <div className="textile-gallery-grid">
        <div className="textile-image-card">
          <div className="textile-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85"
              alt="Textile fabric material"
              loading="lazy"
            />
            <span className="textile-image-tag">01 / FABRIC</span>

            <div className="textile-image-overlay">
              <span>♻</span>
              <h3>{isHindi ? 'कपड़ा अपशिष्ट' : 'Textile Waste'}</h3>
              <p>
                {isHindi
                  ? 'पुराने कपड़ों और कपड़े के टुकड़ों को नए संसाधनों में बदलें।'
                  : 'Turn discarded fabrics into valuable reusable resources.'}
              </p>
            </div>
          </div>
        </div>

        <div className="textile-image-card">
          <div className="textile-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=85"
              alt="Clothing and textile materials"
              loading="lazy"
            />
            <span className="textile-image-tag">02 / REUSE</span>

            <div className="textile-image-overlay">
              <span>✳</span>
              <h3>{isHindi ? 'स्मार्ट पुनः उपयोग' : 'Smart Reuse'}</h3>
              <p>
                {isHindi
                  ? 'उपयोगी कपड़ों को दोबारा इस्तेमाल करने के अवसर खोजें।'
                  : 'Explore opportunities to reuse and repurpose textile materials.'}
              </p>
            </div>
          </div>
        </div>

        <div className="textile-image-card">
          <div className="textile-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?auto=format&fit=crop&w=900&q=85"
              alt="Textile production materials"
              loading="lazy"
            />
            <span className="textile-image-tag">03 / RECYCLE</span>

            <div className="textile-image-overlay">
              <span>🌱</span>
              <h3>{isHindi ? 'पुनर्चक्रण भविष्य' : 'Recycling Future'}</h3>
              <p>
                {isHindi
                  ? 'कपड़ा अपशिष्ट को टिकाऊ उत्पादन से जोड़ें।'
                  : 'Connect textile waste with sustainable production opportunities.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="textile-gallery-bottom">
        <div>
          <span className="gallery-bottom-icon">♻</span>

          <h3>
            {isHindi
              ? 'हर कपड़े को एक नया मौका दें'
              : 'Give Every Fabric a Second Chance'}
          </h3>

          <p>
            {isHindi
              ? 'TextileLoop AI के साथ फैक्ट्री और रिसाइकलर को जोड़ें।'
              : 'Connect factories and recyclers through TextileLoop AI.'}
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={onStartExchange}
        >
          {isHindi ? 'एक्सचेंज शुरू करें ↗' : 'Start Exchange ↗'}
        </button>
      </div>
    </section>
  );
}
