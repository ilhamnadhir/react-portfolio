function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth"
    })
  }

  return (
    <nav className="navbar">
      <span className="logo">Ilham</span>

      <div className="nav-links">
        <button onClick={() => scrollTo("about")}>About</button>
        <button onClick={() => scrollTo("skills")}>Skills</button>
        <button onClick={() => scrollTo("projects")}>Projects</button>
        <button onClick={() => scrollTo("contact")}>Contact</button>
      </div>
    </nav>
  )
}

export default Navbar
