import "./Industries.css";
export default function Industries() {
  return (
<>
<section className="s" id="industries">
  <div className="wrap">
    <div className="s-head"><div><div className="eyebrow">Industry Expertise</div><h2>Enter through your industry and your business challenge.</h2></div>
      <div><p>Domain-aligned Data, Analytics, and Agentic AI solutions tailored to regulated workflows, operational efficiency, and measurable enterprise outcomes.</p><a className="link" style={{marginTop:'16px'}} href="#">Explore all industries →</a></div></div>
    <div className="ind">
      <div className="ind-nav">
        <div className="tabs" role="tablist" id="tabs"></div>
        <div className="ind-vis"><img id="industry-photo" alt="" loading="lazy" /></div>
      </div>
      <div className="panel" id="panel"></div>
    </div>
  </div>
</section>
</>
  );
}
