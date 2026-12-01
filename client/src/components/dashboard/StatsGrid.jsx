import { Clapperboard, Star, Trophy, Layers3 } from "lucide-react";
import StatCard from "./StatCard";

export default function StatsGrid({ stats }) {
  return (
    <section className="stats-grid">
      <StatCard icon={<Clapperboard />} label="TOTAL MOVIES" value={stats.total} note="In your collection" color="purple" />
      <StatCard icon={<Star />} label="AVERAGE RATING" value={stats.average} note="Out of 5.0" color="gold" />
      <StatCard icon={<Trophy />} label="TOP PICKS" value={stats.top} note="Rated five stars" color="pink" />
      <StatCard icon={<Layers3 />} label="FAVORITE GENRE" value={stats.favorite} note="Most collected genre" color="blue" compact />
    </section>
  );
}
