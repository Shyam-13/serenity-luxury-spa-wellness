import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import heroSanctuary from '../assets/hero-sanctuary.jpg';
import heroInterior from '../assets/hero-interior.jpg';
import heroSplit from '../assets/hero-split.jpg';
import { scrollToSection } from '../utils/scrollToSection';
import './HeroExperience.css';

gsap.registerPlugin(ScrollTrigger);

const HERO_METRICS = [
  { value: '14', label: 'Private Villas' },
  { value: '38', label: 'Forest Acres' },
  { value: '100%', label: 'Botanical Craft' },
];

export default function HeroExperience({ ready }) {
  const heroRef = useRef(null);
  const introRef = useRef(null);
  const layer1Ref = useRef(null);
  const layer1ImgRef = useRef(null);
  const layer2Ref = useRef(null);
  const layer2ImgRef = useRef(null);
  const statementRef = useRef(null);
  const splitRef = useRef(null);
  const splitMediaRef = useRef(null);
  const splitImgRef = useRef(null);
  const splitContentRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollCueRef = useRef(null);
  const chapterTextRef = useRef(null);

  // Elegant initial page entrance reveal (only once preloader clears)
  useLayoutEffect(() => {
    if (!ready) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set('.hero__intro-line', { yPercent: 0, opacity: 1 });
        gsap.set('.hero__intro-fade', { y: 0, opacity: 1 });
        return;
      }

      const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
      entrance
        .fromTo(
          layer1ImgRef.current,
          { scale: 1.14 },
          { scale: 1.04, duration: 1.8, ease: 'power2.out' },
          0
        )
        .fromTo(
          '.hero__intro-line',
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.15, stagger: 0.11 },
          0.18
        )
        .fromTo(
          '.hero__intro-fade',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.95, stagger: 0.09 },
          0.55
        );
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  // Multi-phase pinned scroll-driven hero choreography
  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      const ctx = gsap.context(() => {
        // Explicit initial scroll-driven state
        gsap.set(layer2Ref.current, { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(layer2ImgRef.current, { scale: 1.2 });
        gsap.set(statementRef.current, { autoAlpha: 0 });
        gsap.set('.hero__stmt-line', { yPercent: 105, opacity: 0 });
        gsap.set(splitRef.current, { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(splitMediaRef.current, { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(splitImgRef.current, { scale: 1.18, yPercent: 4 });
        gsap.set('.hero__split-anim', { y: 36, opacity: 0 });
        gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: 'left center' });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: '+=310%',
            scrub: 0.85,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!chapterTextRef.current) return;
              const p = self.progress;
              if (p < 0.24) {
                chapterTextRef.current.textContent = '01 / Arrival';
              } else if (p < 0.56) {
                chapterTextRef.current.textContent = '02 / Immersion';
              } else {
                chapterTextRef.current.textContent = '03 / Sanctuary';
              }
            },
          },
        });

        // Subtle continuous progress hairline
        tl.to(progressBarRef.current, { scaleX: 1, duration: 1 }, 0);

        // PHASE 1 (0.00 -> 0.24): Slow zoom on sanctuary, headline glides upward & fades out
        tl.to(
          layer1ImgRef.current,
          { scale: 1.24, yPercent: -5, duration: 0.42 },
          0
        )
          .to(
            layer1Ref.current,
            { filter: 'brightness(0.68)', duration: 0.34 },
            0.04
          )
          .to(
            introRef.current,
            { yPercent: -18, autoAlpha: 0, duration: 0.2, ease: 'power1.in' },
            0.02
          )
          .to(
            scrollCueRef.current,
            { autoAlpha: 0, y: 12, duration: 0.12 },
            0.01
          );

        // PHASE 2 (0.18 -> 0.46): Interior sanctuary wipes up via clip-path & new statement masks in
        tl.to(
          layer2Ref.current,
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.28, ease: 'power2.inOut' },
          0.16
        )
          .to(
            layer2ImgRef.current,
            { scale: 1.03, yPercent: -2, duration: 0.42, ease: 'power1.out' },
            0.16
          )
          .to(
            statementRef.current,
            { autoAlpha: 1, duration: 0.08 },
            0.27
          )
          .to(
            '.hero__stmt-line',
            { yPercent: 0, opacity: 1, duration: 0.14, stagger: 0.03, ease: 'power2.out' },
            0.28
          );

        // Gentle fade out of mid-statement before split-screen emerges
        tl.to(
          statementRef.current,
          { autoAlpha: 0, yPercent: -10, duration: 0.14, ease: 'power1.in' },
          0.48
        );

        // PHASE 3 (0.50 -> 0.80): Full editorial split-screen glides seamlessly upward into ivory canvas
        tl.to(
          splitRef.current,
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.26, ease: 'power2.inOut' },
          0.5
        )
          .to(
            layer2ImgRef.current,
            { scale: 1.12, yPercent: -8, duration: 0.26 },
            0.5
          )
          .to(
            splitMediaRef.current,
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.24, ease: 'power2.out' },
            0.58
          )
          .to(
            splitImgRef.current,
            { scale: 1.0, yPercent: -2, duration: 0.42, ease: 'power1.out' },
            0.58
          )
          .to(
            '.hero__split-anim',
            { y: 0, opacity: 1, duration: 0.2, stagger: 0.035, ease: 'power2.out' },
            0.62
          );

        // PHASE 4 (0.82 -> 1.00): Calm breathing hold with subtle opposing parallax before release
        tl.to(
          splitImgRef.current,
          { yPercent: -6, duration: 0.2 },
          0.82
        ).to(
          splitContentRef.current,
          { yPercent: -2.5, duration: 0.2 },
          0.82
        );
      }, heroRef);

      return () => ctx.revert();
    });

    // Tablet & Mobile: keep hero unpinned for silky native touch scroll, with gentle image parallax
    mm.add('(max-width: 899px)', () => {
      const ctx = gsap.context(() => {
        gsap.to(layer1ImgRef.current, {
          yPercent: 10,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero__mobile-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }, heroRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleScrollTo = (id) => {
    scrollToSection(id);
  };

  return (
    <section id="hero" ref={heroRef} className="hero" aria-label="Cinematic Hero Experience">
      {/* Stage 1: Arrival Sanctuary */}
      <div className="hero__mobile-stage">
        <div ref={layer1Ref} className="hero__layer hero__layer--one">
          <img
            ref={layer1ImgRef}
            src={heroSanctuary}
            alt="SERENITY luxury tropical spa infinity pool overlooking misty emerald mountains at sunrise"
            className="hero__bg-img"
            fetchPriority="high"
          />
          <div className="hero__scrim hero__scrim--one" aria-hidden="true" />
        </div>

        <div ref={introRef} className="hero__intro">
          <div className="container--wide hero__intro-inner">
            <span className="eyebrow eyebrow--light hero__intro-fade">
              Ubud Highlands · Bali
            </span>

            <h1 className="hero__title display-serif">
              <span className="mask-line">
                <span className="mask-line__inner hero__intro-line">Rediscover</span>
              </span>
              <span className="mask-line">
                <span className="mask-line__inner hero__intro-line">
                  The Art <em>Of Living.</em>
                </span>
              </span>
            </h1>

            <div className="hero__intro-bottom hero__intro-fade">
              <p className="hero__subtitle">
                A secluded tropical spa and wellness sanctuary shaped by mineral springs,
                ancient botanical rituals, and quiet architectural stillness.
              </p>

              <div className="hero__cta-row">
                <button
                  type="button"
                  className="btn-pill btn-pill--light"
                  onClick={() => handleScrollTo('#treatments')}
                >
                  <span>Explore Experience</span>
                  <ArrowRight size={14} strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>

          <div ref={scrollCueRef} className="hero__scroll-cue" aria-hidden="true">
            <span className="hero__scroll-label">Scroll to descend</span>
            <span className="hero__scroll-track">
              <span className="hero__scroll-runner" />
            </span>
            <ArrowDown size={13} strokeWidth={1.4} />
          </div>
        </div>
      </div>

      {/* Stage 2: Clipped Interior Immersion (desktop scrub sequence) */}
      <div ref={layer2Ref} className="hero__layer hero__layer--two">
        <img
          ref={layer2ImgRef}
          src={heroInterior}
          alt="Minimalist travertine soaking tub framed by sheer ivory linen curtains and tropical foliage"
          className="hero__bg-img"
        />
        <div className="hero__scrim hero__scrim--two" aria-hidden="true" />
      </div>

      <div ref={statementRef} className="hero__statement" aria-hidden="true">
        <div className="container--wide">
          <span className="eyebrow eyebrow--light">02 · Sanctuary</span>
          <h2 className="hero__statement-title display-serif">
            <span className="mask-line">
              <span className="mask-line__inner hero__stmt-line">
                Where silence becomes
              </span>
            </span>
            <span className="mask-line">
              <span className="mask-line__inner hero__stmt-line">
                your most <em>restorative luxury.</em>
              </span>
            </span>
          </h2>
          <p className="hero__statement-copy">
            Thirty-eight acres of untouched forest canopy, designed to slow the pulse
            back to the rhythm of warm rain, limestone, and breath.
          </p>
        </div>
      </div>

      {/* Stage 3: Editorial Split-Screen Philosophy Transition */}
      <div ref={splitRef} className="hero__split">
        <div className="hero__split-grid">
          <div ref={splitMediaRef} className="hero__split-media">
            <img
              ref={splitImgRef}
              src={heroSplit}
              alt="Sandstone stepping stones across a dark reflecting pond bordered by ferns and warm brass lanterns"
              className="hero__split-img"
            />
          </div>

          <div ref={splitContentRef} className="hero__split-content">
            <div className="hero__split-inner">
              <span className="eyebrow hero__split-anim">01 / The Sanctuary</span>
              <h2 className="hero__split-title display-serif hero__split-anim">
                Architecture Shaped by <em>Stillness &amp; Earth.</em>
              </h2>
              <p className="body-copy hero__split-anim">
                Carved softly into volcanic highland terraces, every pavilion at Serenity
                dissolves the boundary between shelter and rainforest. Natural travertine,
                hand-rubbed teak, and spring-fed reflecting pools hold the light as the
                hours drift past.
              </p>

              <div className="hero__metrics hero__split-anim">
                {HERO_METRICS.map((item) => (
                  <div key={item.label} className="hero__metric">
                    <span className="hero__metric-val display-serif">{item.value}</span>
                    <span className="hero__metric-label">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="hero__split-cta hero__split-anim">
                <button
                  type="button"
                  className="btn-link"
                  onClick={() => handleScrollTo('#philosophy')}
                >
                  <span>Our Wellness Philosophy</span>
                  <ArrowRight size={14} strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Chapter Progress Hairline (desktop pinned) */}
      <div className="hero__progress-wrap" aria-hidden="true">
        <span ref={chapterTextRef} className="hero__chapter-label">
          01 / Arrival
        </span>
        <div className="hero__progress-track">
          <div ref={progressBarRef} className="hero__progress-bar" />
        </div>
      </div>
    </section>
  );
}
