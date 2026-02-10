import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [autenticado, setAutenticado] = useState(false);

  const handleLogin = () => {
    if (email === "admin@suret.com" && password === "123456") {
      setAutenticado(true);
    } else {
      alert("Credenciales incorrectas ❌");
    }
  };

  if (autenticado) {
    return (
      <div style={{ padding: 40 }}>
        <h1>SURET - Panel Administrativo</h1>
        <button>Usuarios</button>
        <button>Tarjetas</button>
        <button>Unidades</button>
        <button>Movimientos</button>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "2rem",
          borderRadius: "8px",
          width: "320px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>SURET</h2>

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button
          onClick={handleLogin}
          style={{ width: "100%" }}
        >
          Entrar
        </button>
      </div>
    </div>
  );
}

export default App;
