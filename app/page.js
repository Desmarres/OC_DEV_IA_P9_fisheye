import styles from "./page.module.css";

import { getAllPhotographers } from "./lib/prisma-db";
import Header from "./components/Header/Header";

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
        <ul>
          {photographers.map((photographer) => (
            <li key={photographer.id}>
              {photographer.name}
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
