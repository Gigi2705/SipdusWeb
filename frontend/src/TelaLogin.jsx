import "./TelaLogin.css";
import logo from "./assets/bentaologo.png";
export default function TelaLogin() {
  return (
    <div className="container">
      <div className="card">
        
        <div className="left">
          <img src={logo} alt="logo" className="logo" />
          <h1>Faça Login</h1>
          <p>com sua conta da escola</p>
        </div>

        <div className="right">
          <input type="email" placeholder="E-mail..." />

          <span className="link">esqueceu o e-mail?</span>

          <div className="buttons">
            <button className="criar">Criar conta</button>
            <button className="entrar">Avançar</button>
          </div>
        </div>

      </div>
    </div>
  );
}