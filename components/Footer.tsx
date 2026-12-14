import "./Footer.css";
export default function Footer() {
  return (
<>
<footer id="company">
  <div className="wrap">
    <div className="f-grid">
      <div>
        <img src="/logo.png" alt="Aptus Data Labs" />
        <p style={{maxWidth:'320px'}}>A next-generation Data & AI company delivering scalable, intelligent and industry-aligned solutions across enterprises and industries.</p>
        <p style={{marginTop:'18px'}}><a href="mailto:info@aptusdatalabs.com">info@aptusdatalabs.com</a><br /><a href="tel:+918861769911">+91 88617 69911</a></p>
      </div>
      <div><h5>Platforms</h5><ul><li><a href="#">aptgenAI</a></li><li><a href="#">Pie</a></li><li><a href="#">aptAIHub</a></li><li><a href="#">aptVeri5</a></li><li><a href="#">aptCheck</a></li></ul></div>
      <div><h5>Industries</h5><ul><li><a href="#">Pharma & Life Sciences</a></li><li><a href="#">Banking</a></li><li><a href="#">Finance</a></li><li><a href="#">Manufacturing & Supply Chain</a></li><li><a href="#">Technology & Platforms</a></li></ul></div>
      <div><h5>Capabilities</h5><ul><li><a href="#">Data & AI Strategy</a></li><li><a href="#">Data, AI & Decision Intelligence</a></li><li><a href="#">Cloud & AI Infrastructure</a></li><li><a href="#">Generative & Agentic AI</a></li></ul></div>
      <div><h5>Company</h5><ul><li><a href="#">About us</a></li><li><a href="#">News & Media</a></li><li><a href="#">Contact us</a></li><li><a href="#">Resources</a></li></ul></div>
    </div>
    <div className="f-bot"><span>© 2026 Aptus Data Labs. All rights reserved.</span><div><a href="#">Privacy Policy</a><a href="#">Terms & Conditions</a><a href="#">Accessibility</a><a href="#">Cookie Settings</a></div></div>
  </div>
</footer>
</>
  );
}
