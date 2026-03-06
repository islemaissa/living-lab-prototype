export interface MindmapBranch {
  category: string;
  ideas: string[];
}

export interface MindmapData {
  problem: string;
  branches: MindmapBranch[];
}

export const mindmapData: MindmapData = {
  problem: "Gestion des déchets plastiques",
  branches: [
    { category: "Sensibilisation", ideas: ["Campagnes dans les écoles", "Ateliers citoyens"] },
    { category: "Technologie", ideas: ["Application de signalement", "Capteurs dans les poubelles"] },
  ],
};