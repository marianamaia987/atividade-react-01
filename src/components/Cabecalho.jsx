function Cabecalho() {
  return (
    <nav className="navbar navbar-dark bg-primary">
      <div className="container">
        <span className="navbar-brand mb-0 h1">Meu Portfólio</span>
        <button
          className="btn btn-light"
          onClick={() => alert("Bem-vindo(a) ao meu site!")}
        >
          Saudação
        </button>
      </div>
    </nav>
  );
}

export default Cabecalho;