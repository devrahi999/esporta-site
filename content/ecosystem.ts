import type { LucideIcon } from "lucide-react";
import {
  ClipboardList,
  Crosshair,
  Gamepad2,
  Shield,
  UserStar,
  Video,
} from "lucide-react";


export type EcosystemGroup = {
  title: string;
  description: string;
  icon: LucideIcon;
};

/** The six community groups Esporta serves (PRD §16). */
export const ecosystemGroups: EcosystemGroup[] = [
  {
    title: "Players",
    description: "Build an esports identity around your game, role and journey.",
    icon: Gamepad2,
  },
  {
    title: "Teams",
    description: "Establish your team's identity, roster and presence.",
    icon: Shield,
  },
  {
    title: "Coaches",
    description: "Bring your expertise to the people and teams who need it.",
    icon: UserStar,
  },
  {
    title: "Managers",
    description: "Organize rosters, recruitment and day-to-day team life.",
    icon: ClipboardList,
  },
  {
    title: "Analysts",
    description: "Turn esports knowledge into a visible, connected role.",
    icon: Crosshair,
  },
  {
    title: "Creators",
    description: "Publish short-form content and grow with the community.",
    icon: Video,
  },
];
