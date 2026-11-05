export type EcosystemGroup = {
  title: string;
  description: string;
};

/** The six community groups Esporta serves (PRD §16). */
export const ecosystemGroups: EcosystemGroup[] = [
  {
    title: "Players",
    description: "Build an esports identity around your game, role and journey.",
  },
  {
    title: "Teams",
    description: "Establish your team's identity, roster and presence.",
  },
  {
    title: "Coaches",
    description: "Bring your expertise to the people and teams who need it.",
  },
  {
    title: "Managers",
    description: "Connect the people, roles, and opportunities behind a team.",
  },
  {
    title: "Analysts",
    description: "Turn esports knowledge into a visible, connected role.",
  },
  {
    title: "Creators",
    description: "Share esports content with people who understand your scene.",
  },
];
