import {
  Bell,
  Bot,
  Briefcase,
  Building2,
  ChartColumnIncreasing,
  CircleCheck,
  FileText,
  FileUp,
  Gauge,
  GraduationCap,
  Heart,
  Languages,
  Layers,
  Library,
  Lightbulb,
  Mail,
  Newspaper,
  PenLine,
  Radio,
  Rocket,
  Scale,
  School,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  UserRound,
  Users,
  WandSparkles,
  Presentation,
} from "lucide-react";
import { cn, toneClasses } from "@/lib/utils";

const map = {
  sparkles: Sparkles,
  radio: Radio,
  chart: ChartColumnIncreasing,
  trophy: Trophy,
  languages: Languages,
  shield: ShieldCheck,
  users: Users,
  bot: Bot,
  library: Library,
  trending: TrendingUp,
  layers: Layers,
  scale: Scale,
  file: FileText,
  bell: Bell,
  wand: WandSparkles,
  upload: FileUp,
  gauge: Gauge,
  check: CircleCheck,
  target: Target,
  rocket: Rocket,
  heart: Heart,
  lightbulb: Lightbulb,
  school: School,
  building: Building2,
  teacher: Presentation,
  student: GraduationCap,
  parent: UserRound,
  mail: Mail,
  briefcase: Briefcase,
  newspaper: Newspaper,
  pen: PenLine,
};

/** Renders a named icon from lib/content. */
export function Icon({ name, className }) {
  const Cmp = map[name] ?? Sparkles;
  return <Cmp className={className} aria-hidden />;
}

/** Icon on a rounded, tone-tinted tile. */
export function IconTile({ name, tone = "brand", size = "md", className }) {
  const t = toneClasses[tone];
  const box = size === "lg" ? "size-14 rounded-2xl" : size === "sm" ? "size-9 rounded-xl" : "size-12 rounded-2xl";
  const icon = size === "lg" ? "size-7" : size === "sm" ? "size-[18px]" : "size-6";
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center", box, t.soft, t.text, className)}>
      <Icon name={name} className={icon} />
    </span>
  );
}
