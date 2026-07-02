import {
  Hash,
  Spline,
  Thermometer,
  Octagon,
  SlidersHorizontal,
  Braces,
  Radio,
  BookOpen,
  Search,
  Plug,
  Brain,
  Database,
  Grid3x3,
  Link2,
  GitBranch,
  ScanLine,
  Wand2,
  ShieldCheck,
  Layers,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  hash: Hash,
  vector: Spline,
  thermometer: Thermometer,
  octagon: Octagon,
  sliders: SlidersHorizontal,
  braces: Braces,
  radio: Radio,
  book: BookOpen,
  search: Search,
  plug: Plug,
  brain: Brain,
  database: Database,
  grid: Grid3x3,
  link: Link2,
  git: GitBranch,
  scan: ScanLine,
  wand: Wand2,
  shield: ShieldCheck,
  layers: Layers,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = map[name] ?? Hash;
  return <Cmp className={className} />;
}
