function CartaoPerfil() {
  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <img
              src="https://i.pravatar.cc/400"
              className="card-img-top"
              alt="Foto"
            />
            <div className="card-body">
              <h5 className="card-title">Mariana</h5>
              <p className="card-text">
                Estudante de Sistemas de Informação, apaixonado por tecnologia.
              </p>
              <a href="https://github.com/marianamaia987" className="btn btn-dark">
                Meu GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartaoPerfil;