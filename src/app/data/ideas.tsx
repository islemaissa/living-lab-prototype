export interface Idea {
  id: number;
  text: string;
  category: string;
  votes: number;
}

export const initialIdeas: Idea[] = [
  { id: 1, text: "Créer une application pour signaler les déchets", category: "Technologie", votes: 8 },
  { id: 2, text: "Organiser des journées de nettoyage", category: "Sensibilisation", votes: 5 },
];