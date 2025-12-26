import { useState } from "react";
import styles from "./app.module.css";

export default function App() {
  const [copiar, setCopiar] = useState("Copiar Senha");
  const [senha, setSenha] = useState("");

  function gerarSenha() {
    const caracteres =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let senhaGerada = "";
    const tamanhoSenha = 8;

    for (let i = 0; i < tamanhoSenha; i++) {
      senhaGerada += caracteres.charAt(
        Math.floor(Math.random() * caracteres.length)
      );
    }

    setSenha(senhaGerada);
  }

  function copiarSenha() {
    if (!senha) return;

    navigator.clipboard.writeText(senha);

    setCopiar("Copiado!");
    setTimeout(() => setCopiar("Copiar Senha"), 3000);
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Gerador de Senhas</h1>

        <div className={styles.groupsButtons}>
          <button onClick={gerarSenha}>Gerar Senha</button>
          <button onClick={copiarSenha}>{copiar}</button>
        </div>

        <span className={styles.password}>
          {senha || "Clique em gerar senha"}
        </span>
      </div>
    </div>
  );
}
