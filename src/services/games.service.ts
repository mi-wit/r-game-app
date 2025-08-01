import { GamesResponse } from "../models/game.model";
import { use } from "react";

const RAWG_KEY = "ea729aedb2094d0e989a7f509febf74e";

export async function getGames() {
  const response = await fetch(
    `https://api.rawg.io/api/games?key=${RAWG_KEY}`,
    {
      method: "GET",
    }
  );
  const result = (await response.json()) as GamesResponse;

  return result.results;
}
