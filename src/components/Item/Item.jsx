import styles from "./Item.module.css";

export const Item = ({ name, author, price, image, editorial, year, children }) => {
  const cleanImage = image || "";
  const isExternalOrData = /^(https?:\/\/|data:image\/)/i.test(cleanImage);
  const imageSrc = isExternalOrData
    ? cleanImage
    : `${import.meta.env.BASE_URL}${cleanImage.replace(/^\//, "")}`;

  return (
    <article className={styles.card}>
      <img src={imageSrc} alt={name} />

      <p className={styles.author}>Autor: {author}</p>
      <p className={styles.editorial}>Editorial: {editorial} ({year})</p>
      <p className={styles.price}>${price}</p>

      {children}
    </article>
  );
};