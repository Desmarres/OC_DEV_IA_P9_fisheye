import styles from "./page.module.css";
import { getAllPhotographers } from "./lib/prisma-db";
import Header from "./components/Header/Header";
import PhotographerDescription from "./components/PhotographerDescription/PhotographerDescription";
import PhotographerCardLink from "./components/PhotographerCardLink/PhotographerCardLink";

export default async function Home() {
  const photographers = await getAllPhotographers();

  return (
    <>
      <Header>
        <h1 className={styles.title}>
          Nos photographes
        </h1>
      </Header>

      <main>
        <ul className={styles.listPhotographers}>
          {photographers.map((photographer, index) => (
            <li key={photographer.id}>
              <PhotographerCardLink
                id={photographer.id}
                name={photographer.name}
                portrait={photographer.portrait}
                priority={index === 0}
              />
              <PhotographerDescription
                city={photographer.city}
                country={photographer.country}
                tagline={photographer.tagline}
                price={photographer.price}
              />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
