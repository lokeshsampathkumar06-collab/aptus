import "./Capabilities.css";
export default function Capabilities() {
  return (
<>
<section className="s" id="capabilities">
  <div className="wrap">
    <div className="s-head"><div><div className="eyebrow">Core capabilities</div><h2>Four connected capabilities, one delivery model.</h2></div>
      <div><p>Foundations first, intelligence on top, engineered and governed for production. With advisory, deployment and AI talent supporting every stage.</p><a className="link" style={{marginTop:'16px'}} href="#">View all capabilities →</a></div></div>
    <div className="grid g4">
      <a className="card c-cap1" href="#"><span className="n">01</span><h3>Cloud & AI Infrastructure</h3><p>Power data and AI workloads with secure, scalable cloud infrastructure built for performance, resilience and efficiency.</p><div className="cap-vis"><svg viewBox="0 25 200 155" data-k="cloud"></svg></div><span className="link">Explore capability →</span></a>
      <a className="card c-cap2" href="#"><span className="n">02</span><h3>Data, AI & Decision Intelligence</h3><p>Transform enterprise data into predictive insights that optimize operations, automate processes and unlock growth.</p><div className="cap-vis"><svg viewBox="0 25 200 155" data-k="decision"></svg></div><span className="link">Explore capability →</span></a>
      <a className="card c-cap3" href="#"><span className="n">03</span><h3>Generative & Agentic AI</h3><p>Build a trusted, governed, AI-ready data foundation for reliable analytics and faster enterprise decisions.</p><div className="cap-vis"><svg viewBox="0 25 200 155" data-k="agentic"></svg></div><span className="link">Explore capability →</span></a>
      <a className="card c-cap4" href="#"><span className="n">04</span><h3>Data & AI Talent Solutions</h3><p>Accelerate delivery with specialized Data, AI, cloud and engineering talent through flexible staffing and dedicated squads.</p><div className="cap-vis"><svg viewBox="0 25 200 155" data-k="talent"></svg></div><span className="link">Explore capability →</span></a>
    </div>
  </div>
</section>
</>
  );
}
