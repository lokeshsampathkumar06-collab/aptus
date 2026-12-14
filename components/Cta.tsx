import "./Cta.css";
export default function Cta() {
  return (
<>
<section className="band" id="contact">
  <div className="wrap">
    <h2>Let’s build what’s next with Data + AI.</h2>
    <a className="btn" href="mailto:info@aptusdatalabs.com">Talk to an Expert</a>
    <svg className="band-art" viewBox="0 0 228 218" aria-hidden="true" fill="none" stroke="currentColor">
      <circle cx="142" cy="86" r="83" strokeDasharray="7 7"/>
      <circle cx="100" cy="118" r="98" fill="var(--blue)"/>
      <path d="M2 118A98 98 0 0 1 100 20A98 98 0 0 1 2 118Z" fill="#fff"/>
      <path d="M198 118A98 98 0 0 1 100 216A98 98 0 0 1 198 118Z" fill="var(--green)" stroke="var(--green)"/>
      <path d="M100 20A98 98 0 0 0 198 118M2 118A98 98 0 0 1 100 216"/>
      <path d="M100 106l12 12-12 12-12-12Z" fill="var(--green)" stroke="none"/>
    </svg>
  </div>
</section>
</>
  );
}
