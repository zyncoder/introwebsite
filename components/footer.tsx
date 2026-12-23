const links = [
  ["GitHub", "https://github.com/zyncoder"],
  ["LinkedIn", "https://www.linkedin.com/in/royrajeev/"],
  ["Instagram", "https://www.instagram.com/rajxxv"],
  ["Dribbble", "https://dribbble.com/zyncoder"],
];

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <h2 className="section-title"><span className="cutout">Write</span> to me</h2>
        <a className="footer-email" href="mailto:hey@rajeevroy.in">hey@rajeevroy.in</a>
        <div className="footer-bottom">
          <ul className="footer-links">
            {links.map(([name, href]) => (
              <li key={name}><a href={href}>{name}</a></li>
            ))}
          </ul>
          <p>Rajeev Roy</p>
        </div>
      </div>
    </footer>
  );
}
