// Steg 3 · Härledd data. State = det användaren valt (filtret). Resultatet räknar vi ut varje gång.
// UPPGIFT:
//   - const [filter, setFilter] = useState<FilterTyp>(tomtFilter);
//   - const synliga = filtreraPrylar(prylar, filter);    (ingen state för synliga! Det är härlett)
//   - rendera <Filter filter={filter} onChange={setFilter} /> ovanför listan
//   - rendera <p className="antal" aria-live="polite">Visar {synliga.length} av {prylar.length} prylar</p>
//   - är synliga tom? visa <p>Inga prylar matchar dina filter.</p> istället för <Prylar>
//   - annars <Prylar prylar={synliga} ... />
import { useState } from "react";
import Layout from "./components/Layout.tsx";
import Prylar from "./components/Prylar.tsx";
import Card from "./components/Card.tsx";
import { prylar } from "./data/prylar.ts";
import { toggleFavorit } from "./utils/favoriter.ts";

export default function App() {
  const [favoriter, setFavoriter] = useState<number[]>([]);

  function hanteraToggle(id: number) {
    setFavoriter(toggleFavorit(favoriter, id));
  }

  return (
    <Layout antalFavoriter={favoriter.length}>
      <Prylar prylar={prylar} favoriter={favoriter} onToggleFavorit={hanteraToggle} />
      <Card rubrik="Så funkar det">
        <ol>
          <li>Hitta en pryl hos en granne.</li>
          <li>Tryck på Låna.</li>
          <li>Hämta, använd och lämna tillbaka.</li>
        </ol>
      </Card>
    </Layout>
  );
}
