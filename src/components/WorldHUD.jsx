import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { SCENES } from '../experience/cameraPath';
import './WorldHUD.css';

export default function WorldHUD({
  progress,
  activeSceneIndex,
  onJumpToScene,
  onOpenBooking,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scene = SCENES[activeSceneIndex] || SCENES[0];
  const isFinal = progress >= 0.905;
  const showScrollHint = progress < 0.04;

  const handleJump = (sceneItem) => {
    setMenuOpen(false);
    onJumpToScene(sceneItem.jumpProgress);
  };

  return (
    <div className="hud">
      {/* Top Minimal Transparent Navigation */}
      <header className="hud__nav">
        <button
          type="button"
          className="hud__brand"
          onClick={() => handleJump(SCENES[0])}
          aria-label="Return to Jungle Aerial Intro"
        >
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="12" stroke="#E7D4AF" strokeWidth="1.2" />
            <circle cx="16" cy="16" r="3" fill="#E7D4AF" />
          </svg>
          <span>SERENITY</span>
        </button>

        <nav className="hud__links" aria-label="3D tour chapters">
          {[SCENES[1], SCENES[3], SCENES[4], SCENES[5], SCENES[6]].map((item) => (
            <button
              key={item.id}
              type="button"
              className={`hud__link ${scene.id === item.id ? 'hud__link--active' : ''}`}
              onClick={() => handleJump(item)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hud__actions">
          <button
            type="button"
            className="hud__reserve"
            onClick={() => onOpenBooking({ type: 'Private Sanctuary Stay' })}
          >
            <span>Reserve</span>
            <ArrowUpRight size={14} strokeWidth={1.6} />
          </button>
          <button
            type="button"
            className="hud__menu-btn"
            aria-label={menuOpen ? 'Close chapter menu' : 'Open chapter menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile Chapter Menu Drawer */}
      {menuOpen && (
        <div className="hud__drawer" role="dialog" aria-label="Resort chapters">
          <div className="hud__drawer-list">
            {SCENES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`hud__drawer-item ${scene.id === item.id ? 'is-active' : ''}`}
                onClick={() => handleJump(item)}
              >
                <span className="hud__drawer-num">{item.index}</span>
                <span className="display-serif">{item.label}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn-pill btn-pill--gold"
            onClick={() => {
              setMenuOpen(false);
              onOpenBooking({ type: 'Private Sanctuary Stay' });
            }}
          >
            <span>Discover Your Stay</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      )}

      {/* Right-Edge Minimal Vertical 8-Scene Rail */}
      <aside className="hud__rail" aria-label="Journey progress chapters">
        {SCENES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`hud__dot ${idx === activeSceneIndex ? 'hud__dot--active' : ''}`}
            onClick={() => handleJump(item)}
            title={`${item.index} · ${item.label}`}
            aria-label={`Jump to ${item.label}`}
          >
            <span className="hud__dot-label">{item.label}</span>
            <span className="hud__dot-mark" />
          </button>
        ))}
      </aside>

      {/* Bottom-Left Active Scene Story Label (hides during Scene 08 finale) */}
      <div className={`hud__caption ${isFinal ? 'hud__caption--hidden' : ''}`}>
        <span className="hud__eyebrow">{scene.eyebrow}</span>
        <h2 key={scene.id} className="hud__title display-serif">
          {scene.title}
        </h2>
        <p className="hud__desc">{scene.description}</p>
      </div>

      {/* Gentle Scroll Hint at Arrival */}
      <div className={`hud__scroll-hint ${showScrollHint ? '' : 'hud__scroll-hint--hidden'}`}>
        <span>Scroll to explore in 3D</span>
        <ArrowDown size={14} strokeWidth={1.5} />
      </div>

      {/* Scene 08 Final Cinematic Centered Headline + CTA */}
      <div className={`hud__finale ${isFinal ? 'hud__finale--visible' : ''}`}>
        <span className="hud__finale-eyebrow">SERENITY · Ubud Highlands</span>
        <h1 className="hud__finale-title display-serif">
          Your Private Escape
          <br />
          <em>Into Paradise</em>
        </h1>
        <p className="hud__finale-copy">
          Explore fourteen secluded jungle sanctuaries, warm thermal waters, open-air
          botanical dining, and an unforgettable sunset horizon.
        </p>
        <div className="hud__finale-actions">
          <button
            type="button"
            className="btn-pill btn-pill--gold"
            onClick={() => onOpenBooking({ type: 'Private Escape Into Paradise' })}
          >
            <span>Discover Your Stay</span>
            <ArrowRight size={15} strokeWidth={1.6} />
          </button>
          <button
            type="button"
            className="hud__replay"
            onClick={() => handleJump(SCENES[0])}
          >
            Replay Journey
          </button>
        </div>
      </div>

      {/* Bottom Hairline Journey Progress Rail */}
      <div className="hud__progress" aria-hidden="true">
        <span className="hud__progress-num">{scene.index} / 08</span>
        <div className="hud__progress-track">
          <div
            className="hud__progress-fill"
            style={{ transform: `scaleX(${Math.max(0.015, progress)})` }}
          />
        </div>
        <span className="hud__progress-pct">{Math.round(progress * 100)}%</span>
      </div>
    </div>
  );
}
