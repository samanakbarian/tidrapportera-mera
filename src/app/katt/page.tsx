import type { Metadata } from "next";
import { CatGame } from "@/components/game/CatGame";

export const metadata: Metadata = {
  title: "Katten i Umeå — a 3D cat game",
  description:
    "Play as a cat on a winter night in Umeå: climb Sara Kulturhus, cross the frozen Umeälven, startle the pigeons and find every herring in town.",
};

export default function KattPage() {
  return <CatGame />;
}
