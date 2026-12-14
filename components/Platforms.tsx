import "./Platforms.css";
import "./PlatformScreens.css";
export default function Platforms() {
  return (
<>
<section className="s" id="platforms">
  <div className="wrap">
    <div className="s-head"><div><div className="eyebrow">Aptus Platform Ecosystem</div><h2>Enterprise AI Platforms. Built for Business Impact.</h2></div>
      <div><p>Purpose-built AI platforms and accelerators that help enterprises automate complex workflows, strengthen decision-making, and scale AI securely across business functions.</p><a className="link" style={{marginTop:'16px'}} href="#">View Platform Portfolio →</a></div></div>
    <div className="plat-wrap">
      <div className="plat-tabs" role="tablist" id="plat-tabs"></div>
      <div className="plat-main">
        <div className="plat-info" id="plat-info"></div>
        <div className="plat-stage">
          <div className="af-stage" id="af-stage"></div>
          <button className="af-toggle" id="af-toggle" aria-label="Pause or play platform animation">||</button>
        </div>
      </div>
    </div>
    <div className="chips">
      <small>AI Accelerators & Frameworks</small>
      <div className="chips-view">
        <div className="chips-track">
          <div className="chips-list">
            <span><b>aptPlan</b><small>Demand forecasting & supply planning</small></span>
            <span><b>aptrecruit</b><small>AI-powered recruitment & hiring</small></span>
            <span><b>aptSmarti</b><small>AI surveillance & operational intelligence</small></span>
            <span><b>aptgenAI</b><small>Generative & agentic AI framework</small></span>
            <span><b>aptAIHub</b><small>Enterprise AI enablement ecosystem</small></span>
            <span><b>aptAIFoundry</b><small>AI engineering, MLOps & LLMOps</small></span>
            <span><b>aptAIForce</b><small>On-demand AI talent & delivery squads</small></span>
          </div>
          <div className="chips-list" aria-hidden="true">
            <span><b>aptPlan</b><small>Demand forecasting & supply planning</small></span>
            <span><b>aptrecruit</b><small>AI-powered recruitment & hiring</small></span>
            <span><b>aptSmarti</b><small>AI surveillance & operational intelligence</small></span>
            <span><b>aptgenAI</b><small>Generative & agentic AI framework</small></span>
            <span><b>aptAIHub</b><small>Enterprise AI enablement ecosystem</small></span>
            <span><b>aptAIFoundry</b><small>AI engineering, MLOps & LLMOps</small></span>
            <span><b>aptAIForce</b><small>On-demand AI talent & delivery squads</small></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
</>
  );
}
