interface Props {
  score: number;
  gameSlug: string;
}

const METACRITIC_BG_COLORS = {
  GREY: "bg-[#787878ff]",
  RED: "bg-[#ff6874]",
  ORANGE: "bg-[#ffbd3f]",
  GREEN: "bg-[#00ce7a]",
};

function MetacriticScore({ score, gameSlug }: Props) {
  let bgColor = METACRITIC_BG_COLORS.GREY;
  if (score > 0 && score < 40) {
    bgColor = METACRITIC_BG_COLORS.RED;
  } else if (score > 40 && score < 70) {
    bgColor = METACRITIC_BG_COLORS.ORANGE;
  } else {
    bgColor = METACRITIC_BG_COLORS.GREEN;
  }

  return (
    <div>
      <div
        className={
          bgColor +
          " mt-2 w-5 h-5 rounded inline-flex items-center justify-center text-xs font-bold text-black shadow"
        }>
        {score}
      </div>
      <p className="inline-block ml-2 text-xs tracking-[0.2em] opacity-70">
        <a href={`https://www.metacritic.com/game/${gameSlug}`} target="_blank">
          METACRITIC
        </a>
      </p>
    </div>
  );
}

export default MetacriticScore;
