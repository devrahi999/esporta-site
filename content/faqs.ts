export type FaqItem = {
  category: "About Esporta" | "Profiles and Teams" | "Features and Communities" | "Safety and Support";
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  { category: "About Esporta", question: "What is Esporta?", answer: "Esporta is a social ecosystem built specifically for esports. It brings identities, content, teams, discovery, and communities into one focused platform." },
  { category: "About Esporta", question: "Who can use Esporta?", answer: "Esporta is designed for players, teams, coaches, managers, analysts, content creators, and other people who participate in esports." },
  { category: "About Esporta", question: "Is Esporta only for professional esports players?", answer: "No. Esporta is for people across the esports community, whether they are building experience, joining a team, creating content, supporting others, or competing professionally." },
  { category: "Profiles and Teams", question: "Can I create a team profile?", answer: "Yes. Team profiles are part of Esporta’s ecosystem and give teams a shared place for their identity, roster, and presence." },
  { category: "Profiles and Teams", question: "How can players discover teams?", answer: "Esporta brings player and team identities into the same ecosystem, with discovery and recruitment areas designed to help people explore relevant teams and opportunities." },
  { category: "Profiles and Teams", question: "Can coaches and analysts use Esporta?", answer: "Yes. Coaches and analysts are supported roles, alongside players, managers, teams, and creators." },
  { category: "Features and Communities", question: "What can I share on the Esporta feed?", answer: "The feed is for esports-related content and conversations that help people share their journey and stay connected to their scene." },
  { category: "Features and Communities", question: "What are Esporta communities?", answer: "Communities are spaces where people can connect around shared esports interests, take part in conversations, and discover others in their scene." },
  { category: "Features and Communities", question: "Is Esporta available on Android?", answer: "Yes. Esporta is available through its official Google Play listing. The iOS version is marked as coming soon." },
  { category: "Safety and Support", question: "How can I report inappropriate content or safety concerns?", answer: "Use the reporting mechanism available in the Esporta app for concerning accounts or content. You can also contact info@esporta.site; child-safety reporting details are published in the Child Safety Standards." },
];
