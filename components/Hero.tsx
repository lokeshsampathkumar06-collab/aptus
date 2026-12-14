import "./Hero.css";
export default function Hero() {
  return (
<>
<section className="hero">
  <div className="wrap hero-top">
    <div>
      <h1>Build. Orchestrate.<br />Scale Enterprise AI Agents.</h1>
      <p className="sub">Move from AI experimentation to intelligent execution with Aptus Agent Factory — build, orchestrate, govern and deploy AI agents across business workflows.</p>
      <div className="cta"><a className="btn" href="#platforms">Explore Agentic AI →</a><a className="btn ghost" href="#results">See Case Studies</a></div>
    </div>
    <div className="stats">
      <div><b>100+</b><span>Global Projects Delivered</span></div>
      <div><b>100+</b><span>AI Accelerators & Pre-built Solutions</span></div>
      <div><b>200+</b><span>Trusted by Fortune 500 Companies</span></div>
    </div>
  </div>

  <div className="strip" id="strip">
    <div className="cell c-connect"><span className="pill">Connect</span><svg viewBox="0 30 200 150" data-k="connect"></svg></div>
    <div className="cell c-build"><span className="pill">Build</span><svg viewBox="0 30 200 150" data-k="build"></svg></div>
    <div className="cell c-orch"><span className="pill">Orchestrate</span><svg viewBox="0 30 200 150" data-k="orch"></svg></div>
    <div className="cell c-govern"><span className="pill">Govern</span><svg viewBox="0 30 200 150" data-k="govern"></svg></div>
    <div className="cell c-deploy"><span className="pill">Deploy</span><svg viewBox="0 30 200 150" data-k="deploy"></svg></div>
    <div className="cell c-scale"><span className="pill">Scale</span><svg viewBox="0 30 200 150" data-k="scale"></svg></div>
  </div>
  <div className="strip-pad"></div>
</section>
</>
  );
}
