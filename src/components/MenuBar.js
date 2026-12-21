import Image from "next/image";
import styles from "../app/page.module.css";
import Call from "./Call";

const MenuBar = () => (
  <div className={styles.info}>
    <div>
      <Image
        src="logo-left.svg"
        width={100}
        height={100}
        alt="Logo"
        priority={true}
      />
    </div>
    <div className={styles.cta}>
      <Call />
    </div>
  </div>
);

export default MenuBar;
