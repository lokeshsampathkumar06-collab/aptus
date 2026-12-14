import "./Header.css";
export default function Header() {
  return (
<>
<header>
  <nav className="wrap">
    <a className="logo" href="#"><img src="/logo.png" alt="Aptus Data Labs" /></a>
    <div className="menu">
      <a href="#platforms">Platforms</a><a href="#industries">Industries</a><a href="#capabilities">Capabilities</a>
      <a href="#results">Client Results</a><a href="#insights">Insights</a><a href="#company">Company</a>
    </div>
    <div className="nav-r">
      <a className="hide-m" href="#contact">Contact us</a>
      <a className="btn sm" href="#contact">Talk to an expert</a>
      <button className="burger" aria-label="Menu">☰</button>
    </div>
  </nav>
</header>
</>
  );
}
