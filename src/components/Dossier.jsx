import { memo } from 'react';

function Dossier() {
  return (
    <>
<div id="lit">
    <div className="scrim" data-close></div>
    <div className="plate dz2-plate dz-bevel" id="litPlate">
      
      <div className="dz2-scanlines" aria-hidden="true"></div>
      <div className="dz2-tech-grid" aria-hidden="true"></div>
      <div className="dz-corner tl"></div>
      <div className="dz-corner tr"></div>
      <div className="dz-corner bl"></div>
      <div className="dz-corner br"></div>

      
      <div className="dz-header-watermark" id="litWatermark" style={{display: 'none'}} aria-hidden="true">
        <img id="litHeroImg" alt="" />
      </div>

      
      <header className="dz2-header">
        <div className="dz2-header-left">
          <div className="dz2-brand"><span className="dz2-brand-main">PRAGYA</span><span className="dz2-neon">2027</span></div>
          <div className="dz2-divider"></div>
          <div className="dz2-badge">
            <span className="dz2-pulse-dot"></span>
            <span className="dz2-badge-text">[ <span id="litHeroCode">SEC-05</span> // <span id="litHeroSub">3-DAY SCHEDULE</span> ]</span>
            <span className="dz2-badge-status">PRAGYAA 2027</span>
          </div>
        </div>
        <div className="dz2-header-right">
          <div className="dz2-os-badge"><span className="dz2-pulse-dot"></span> [ SGGS IE&amp;T, NANDED ]</div>
          <button className="dz2-close-btn" data-close aria-label="Close">CLOSE [<span className="dz2-close-x">&times;</span>]</button>
        </div>
      </header>

      
      <div className="dz2-body">
        
        <div className="dz2-hero-section">
          <div className="dz2-hero-meta">
            <span className="dz2-meta-bar"></span>
            <span className="dz2-meta-text">// <span id="litHeroSubCodename">3-DAY SCHEDULE</span></span>
          </div>
          <div className="dz2-hero-title-row">
            <h1 className="dz2-hero-title"><span id="litHeroTitle">SCHEDULE</span> <span className="dz2-pulsing-diamond">◆</span></h1>
            <div className="dz2-incursion-pill">
              <span className="dz2-pulse-dot"></span>
              <span>[ <span id="litHeroThreat" className="dz2-status-word">3 DAYS</span> ]</span>
            </div>
          </div>
        </div>

        
        <div className="dz2-directive-banner">
          <div className="dz2-directive-row1">
            <span className="dz2-directive-tag">[ // OVERVIEW ]</span>
            <div className="dz2-directive-chips">
              <span className="dz2-chip"><span className="dz2-dot-sm"></span> <span id="litMasterTag">3 DAYS</span></span>
            </div>
          </div>
          <p className="dz2-directive-desc" id="litMasterDesc">Three days of competitions, hackathons, guest talks and finals. See what happens on each day.</p>
        </div>

        
        <div className="dz2-vector-selector" id="litVectorSelector">
          <div className="dz2-selector-hdr">
            <span className="dz2-selector-lbl">[ // SELECT TO VIEW DETAILS ]</span>
            <span className="dz2-phase-count" id="litPhaseCount">3 OPTIONS</span>
          </div>
          <div className="dz2-sub-grid cols-3" id="litSubList" role="tablist" aria-label="Options">
            
          </div>
        </div>

        
        <div className="dz2-scrubber-wrap" id="litScrubberWrap">
          <div className="dz2-scrubber-track">
            <div className="dz2-scrubber-fill" id="litScrubberFill" style={{width: '33.3%'}}></div>
          </div>
          <div className="dz2-scrubber-status">
            <span><strong className="dz2-slate-300">TIP:</strong> TAP A BOX ABOVE (OR USE ← →) TO SWITCH</span>
            <span>PRAGYAA 2027 // SGGS IE&amp;T</span>
          </div>
        </div>

        
        <div className="dz2-intel-hdr">
          <div className="dz2-intel-hdr-left">
            <span className="dz2-neon">//</span> <span className="dz2-intel-hdr-title">[ DETAILS ]</span>
          </div>
          <div className="dz2-intel-hdr-chip">
            <span className="dz2-pulse-dot"></span> [ <span id="litDetailTag">DAY 1</span> ]
          </div>
        </div>

        
        <div className="dz2-sub-headline-wrap">
          <h2 className="dz2-sub-title" id="litDetailName">DAY 1: OPENING DAY</h2>
          <div className="dz2-spec-pill" id="litDetailSpecs">
            <strong className="dz2-spec-lead">// INFO:</strong>
            <span id="litDetailSpecsText" className="dz2-spec-val">9:00 AM - 10:00 PM</span>
            <span className="dz2-spec-sep">|</span>
            <span id="litDetailSpecsSec" className="dz2-spec-sec">OPENING &amp; HACKATHON START</span>
          </div>
        </div>

        
        <div className="dz2-cards-stack" id="litDetailDossier">
          
        </div>

        
        <div className="dz2-utilities-row">
          <div className="dz2-util-links" id="litUtilLinks">
            <button className="dz2-util-btn" id="litActionBtn" type="button"><span className="dz2-green-bullet">■</span> <span id="litActionBtnText">REGISTER NOW</span></button>
          </div>
        </div>

        
        <footer className="dz2-footer-hud">
          <div className="dz2-hud-left">
            <span>◉ SGGS IE&amp;T, NANDED</span>
            <span className="dz2-hud-sep"></span>
            <span>◇ 3 DAYS OF EVENTS</span>
            <span className="dz2-hud-sep"></span>
            <span>OPEN TO ALL STUDENTS</span>
          </div>
          <div className="dz2-hud-right">
            <span className="dz2-pulse-dot"></span>
            <span className="dz2-hud-stream">QUESTIONS? SEE THE FAQ SECTION <span className="dz2-neon">| PRAGYAA 2027</span></span>
          </div>
        </footer>
      </div>

      
      <div className="dz-toast" id="dzToast">
        <span className="dz-pulse-dot"></span>
        <span id="dzToastText">MORE DETAILS WILL BE ANNOUNCED SOON</span>
      </div>
    </div>
  </div>
    </>
  );
}

export default memo(Dossier);