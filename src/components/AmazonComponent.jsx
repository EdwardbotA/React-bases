import styles from "./AmazonComponent.module.css";

const AmazonComponent = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.header}>Amazon</h1>
      <p className={styles.paragraph}>Work hard. Have fun. Make history.</p>
      {/* Not affected by the css styles created inside the modules */}
      <p className="paragraph">Invent. Simplify. Deliver results.</p>
    </div>
  );
};

export default AmazonComponent;
