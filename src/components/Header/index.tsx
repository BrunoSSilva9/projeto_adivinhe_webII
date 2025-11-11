import styles from "./styles.module.css";

import logoImg from "../../assets/logo.png";
import tipIcon from "../../assets/tip.svg";

export function Header() {
  return (
    <header className={styles.header}>
      <img src={logoImg} alt="Logo" className={styles.logo} />

      <div className={styles.dicaInfo}>
        <img src={tipIcon} alt="Ícone de Dica" />
        <span>Dica</span>
      </div>
    </header>
  );
}
