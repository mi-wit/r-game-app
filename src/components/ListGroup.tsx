import { useEffect, useState } from "react";
import { Game, GamesResponse } from "../models/game.model";

function ListGroup() {
  const [items, setItems] = useState<Game[]>([]);

  useEffect(() => {
    async function getGames() {
      const API_KEY = "ea729aedb2094d0e989a7f509febf74e";

      const response = await fetch(
        `https://api.rawg.io/api/games?key=${API_KEY}`,
        { method: "GET" }
      );
      const result = (await response.json()) as GamesResponse;
      console.log(result);
      setItems(result.results);
    }

    if (items.length === 0) {
      getGames();
    }
  }, []);

  return (
    <>
      <ul className="border-t-2 border-solid border-slate-700 rounded ">
        {items.length === 0 && <p className="text-red-900">No items found</p>}
        {items.map((item, index) => {
          return (
            <li
              key={item.slug}
              className={
                (index % 2 === 0 ? "bg-slate-900" : "bg-slate-800") +
                " p-2 rounded border-2 border-t-0 border-solid border-slate-700"
              }>
              <img
                className="h-20"
                src={item.background_image}
                alt={item.name + " image"}
              />
              {item.name}
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default ListGroup;
