import React, { useRef, useState, useEffect } from 'react';
import HTMLFlipBook from 'react-pageflip';
import type { MediaOutputDto, MediaPageDto } from '../types/media-output.dto';
import './Flipbook.css';

interface FlipbookProps {
  media: MediaOutputDto;
}

const FiligreeCorners: React.FC<{ size?: number }> = ({ size = 280 }) => {
  const h = size * (380 / 280);

  return (
    <svg
      className="cover-filigree-svg"
      viewBox={`0 0 ${size} ${h}`}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect x="12" y="12" width={size - 24} height={h - 24} fill="none" stroke="#D4AF37" strokeWidth="0.9" opacity="0.55" rx="1" />
      <rect x="18" y="18" width={size - 36} height={h - 36} fill="none" stroke="#D4AF37" strokeWidth="0.4" opacity="0.28" rx="1" />

      <g fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.7">
        <path d="M 18,18 Q 30,10 44,18 Q 36,28 30,38" />
        <path d="M 18,18 Q 10,30 18,44 Q 28,36 38,30" />
        <circle cx="32" cy="12" r="3" fill="#D4AF37" opacity="0.45" />
        <circle cx="12" cy="32" r="3" fill="#D4AF37" opacity="0.45" />
      </g>

      <g fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.7" transform={`translate(${size}, 0) scale(-1,1)`}>
        <path d="M 18,18 Q 30,10 44,18 Q 36,28 30,38" />
        <path d="M 18,18 Q 10,30 18,44 Q 28,36 38,30" />
      </g>

      <g fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.7" transform={`translate(0, ${h}) scale(1,-1)`}>
        <path d="M 18,18 Q 30,10 44,18 Q 36,28 30,38" />
        <path d="M 18,18 Q 10,30 18,44 Q 28,36 38,30" />
      </g>

      <g fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.7" transform={`translate(${size}, ${h}) scale(-1,-1)`}>
        <path d="M 18,18 Q 30,10 44,18 Q 36,28 30,38" />
        <path d="M 18,18 Q 10,30 18,44 Q 28,36 38,30" />
      </g>
    </svg>
  );
};

const Flipbook: React.FC<FlipbookProps> = ({ media }) => {
  const [position, setPosition] = useState<'front' | 'spread' | 'back'>('front');
  const bookRef = useRef<any>(null);
  const pages = (media.pages as MediaPageDto[]) || [];

  // --- Keyboard Logic ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!bookRef.current) return;

      if (e.key === 'ArrowRight') {
        bookRef.current.pageFlip().flipNext();
      } else if (e.key === 'ArrowLeft') {
        bookRef.current.pageFlip().flipPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  // ----------------------

  const handleFlip = (e: any) => {
    const pageIndex = e.data;
    const totalPages = pages.length + 5;

    if (pageIndex <= 1) {
      setPosition('front');
    } else if (pageIndex >= totalPages - 1) {
      setPosition('back');
    } else {
      setPosition('spread');
    }
  };

  if (pages.length === 0) {
    return <div className="no-pages">No pages yet</div>;
  }

  return (
    <div className={`fb-wrapper pos-${position}`}>
      <HTMLFlipBook
        ref={bookRef}
        width={310}
        height={420}
        size="stretch"
        minWidth={315}
        maxWidth={1000}
        minHeight={420}
        maxHeight={1536}
        showCover={false}
        mobileScrollSupport={true}
        drawShadow={false}
        maxShadowOpacity={0}
        onFlip={handleFlip}
        className="flipbook-engine"
        startPage={0}
        flippingTime={1000}
        usePortrait={true}
        startZIndex={0}
        autoSize={true}
        clickEventForward={true}
        useMouseEvents={true}
        showPageCorners={true}
        disableFlipByClick={false}
      >
        {/* PAGE 0: INITIAL BLANK LEFT */}
        <div className="page page-inner page-blank" />

        {/* PAGE 1: FRONT COVER */}
        <div className="page page-cover-front" data-density="hard">
          <div className="book-spine-effect" />
          <FiligreeCorners />
          <div className="cover-content">
            <div className="cover-border">
              <div className="cover-badge-medieval">Chronicles · Vol. I</div>
              <div className="cover-ornament">📜</div>
              <div className="cover-divider" />
              <h2 className="cover-main-title">{media.title || 'Tales of Wonder'}</h2>
              <h3 className="cover-main-title" style={{ marginTop: 4 }}>& Ancient Magic</h3>
              <div className="cover-divider" />
              <p className="cover-sub-title">Illuminated Manuscript</p>
              <div className="cover-footer-area">
                <p className="cover-author-line">Crafted by the Magic Scribe</p>
              </div>
            </div>
          </div>
        </div>

        {/* PAGE 2: ENDPAPER */}
        <div className="page page-back-of-cover" data-density="hard">
          <div className="endpaper-decoration">
            <span className="endpaper-seal">⚜️</span>
            <span className="endpaper-label">This tome belongs to</span>
            <div className="endpaper-name-line" />
          </div>
        </div>

        {/* STORY PAGES */}
        {pages.map((page) => (
          <div key={page.pageNumber} className="page page-inner">
            <div className="page-content">
              <div className="page-chapter-head">
                <span className="page-drop-cap-ornament">· · · ✦ · · ·</span>
              </div>

              <div className="image-frame">
                <img src={page.imageUrl} alt={`Scene ${page.pageNumber}`} />
              </div>

              <div className="text-section">
                <p>{page.text}</p>
              </div>

              <div className="page-footer">
                <span className="page-number">— {page.pageNumber} —</span>
              </div>
            </div>
          </div>
        ))}

        {/* PAGE BEFORE BACK COVER */}
        <div className="page page-back-of-cover" data-density="hard">
          <div className="endpaper-decoration">
            <span className="endpaper-seal">⚜️</span>
            <span className="endpaper-label">generated by KidAI</span>
            <div className="endpaper-name-line" />
          </div>
        </div>

        {/* BACK COVER */}
        <div className="page page-cover-back" data-density="hard">
          <div className="book-spine-effect-right" />
          <FiligreeCorners />
          <div className="back-cover-content">
            <div className="back-cover-border">
              <div className="finish-seal">🌟</div>
              <h2 className="back-cover-title">The End</h2>
              <p className="back-blurb">
                Thus the tale was told, and the scribe's quill rested.
                May your next adventure find you soon.
              </p>
              <div className="back-footer">
                <div className="back-divider" />
                <p className="tagline">Finis · Coronat · Opus</p>
              </div>
            </div>
          </div>
        </div>
      </HTMLFlipBook>

      <div className="fb-controls">
        <button className="fb-nav-btn" onClick={() => bookRef.current?.pageFlip().flipPrev()}>
          ◀ Prev
        </button>
        <button className="fb-nav-btn" onClick={() => bookRef.current?.pageFlip().flipNext()}>
          Next ▶
        </button>
      </div>
    </div>
  );
};

export default Flipbook;
