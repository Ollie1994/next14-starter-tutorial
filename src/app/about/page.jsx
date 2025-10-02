import Image from "next/image";
import styles from "./about.module.css";
const AboutPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.textContainer}>
        <h2>About Agency</h2>
        <h1>
          We create digital ides that are bigger, bolder, braver and better.
        </h1>
        <p>We create digital ideas that are bigger, bolder, braver and better. We belive in good ideas flex</p>
      </div>
      <div className={styles.imgContainer}></div>
    </div>
  );
};
export default AboutPage;
