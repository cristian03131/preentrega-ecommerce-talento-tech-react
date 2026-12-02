import styles from "./SobreNosotros.module.css";

export const SobreNosotros = () => {
  return (
   <main className={styles.page}>
    <section className={styles.container}>
      <span className={styles.badge}>Desde el Big Bang</span>
      <h1 className={styles.title}>Nuestra historia: un universo entre páginas</h1>

      <p className={styles.paragraph}>
        <span className={styles.highlight}>Librería Universo</span> nació con una
        idea simple pero ambiciosa: reunir en un mismo lugar distintos mundos
        que nos ayudan a entender quiénes fuimos, cómo funciona lo que nos
        rodea y qué podemos imaginar hacia adelante.
      </p>

      <p className={styles.paragraph}>
        Desde los grandes capítulos de la historia hasta la lógica de los
        lenguajes de programación, pasando por la curiosidad científica y las
        historias que dejan huella, cada libro es una puerta abierta a una
        galaxia distinta. Creemos que leer no es solo sumar páginas, sino
        encontrar esos títulos que despiertan preguntas, acompañan una etapa o
        cambian una perspectiva.
      </p>

      <p className={styles.paragraph}>
        Este espacio está pensado para que recorrer el catálogo sea cómodo,
        directo y sin vueltas: que puedas descubrir un libro nuevo, detenerte en
        su detalle y armar tu carrito a tu ritmo. Gracias por ser parte de este
        recorrido y por seguir expandiendo este universo lectura a lectura.
      </p>

      <p className={styles.footerNote}>
        “Cada libro abre una órbita nueva para explorar.”
      </p>
    </section>
  </main>
  );
};