import { Platform } from "../models/game.model";

interface Props {
  platforms: Platform[];
}

export default function PlatformList({ platforms }: Props) {
  return (
    <details className="mt-2 w-full">
      <summary>Platforms</summary>
      <ul>
        {platforms.map((platform) => (
          <li className="text-xs" key={platform.platform.slug}>
            {platform.platform.name}
          </li>
        ))}
      </ul>
    </details>
  );
}
