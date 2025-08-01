import { useEffect, useState } from "react";
import { Game, GamesResponse, Platform } from "../models/game.model";
import { getGames } from "../services/games.service";
import PlatformList from "./PlatformList";
import MetacriticScore from "./MetacriticScore";

function ListGroup() {
  const [items, setItems] = useState<Game[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const games = await getGames();

        if (games.length > 0) {
          setItems(games);
        }
      } catch (error) {
        console.error(`There was error while getting games: ${error}`);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <ul className="rounded-md flex flex-row w-full flex-wrap gap-6">
        {items.length === 0 && <p className="text-red-900">No items found</p>}
        {items.map((item, index) => {
          return (
            <li
              key={item.slug}
              className="w-72 rounded-md border-b-2 border-solid border-zinc-700 bg-zinc-800 flex flex-col">
              <img
                className="aspect-video object-cover rounded-md shadow-sm"
                src={item.background_image}
                alt={item.name + " image"}
              />
              <section className="p-2 flex flex-col h-full">
                <span className="mt-2 w-full text-xl font-bold">
                  {item.name}
                </span>

                <MetacriticScore
                  score={item.metacritic}
                  gameSlug={item.slug}></MetacriticScore>
                <PlatformList platforms={item.platforms}></PlatformList>
                <p className="text-xs opacity-50 flex w-full justify-end mt-auto">
                  {new Date(item.released).getFullYear()}
                </p>
              </section>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default ListGroup;
