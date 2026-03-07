"use client";

import React, { useState } from "react";
import ConceptCard from "./ConceptCard";
import PrototypeView from "./PrototypeView";
import ScenarioList from "./ScenarioList";
import MockupScreen from "./MockupScreen";
import WireframeLayout from "./WireframeLayout";

// Mock data - replace with your actual data imports
const CONCEPTS = [
  {
    id: 1,
    title: "Concept Utilisateur",
    description: "Une approche centrée sur l'expérience utilisateur et ses besoins fondamentaux.",
    features: [
      "Interface intuitive et minimaliste",
      "Navigation fluide et prévisible",
      "Design accessible pour tous",
      "Performance optimisée"
    ],
    colorTheme: "blue" as const,
    mockup: {
      title: "Dashboard Personnel",
      sections: [
        {
          label: "Espace Principal",
          content: "Zone de contenu principal avec visualisation des données\nAffichage en temps réel des métriques clés\nIntégration des outils essentiels"
        },
        {
          label: "Navigation",
          content: "• Menu principal avec accès rapide\n• Recherche intelligente intégrée\n• Profil utilisateur personnalisé"
        }
      ]
    },
    wireframes: [
      {
        name: "Vue Desktop",
        sections: [
          { height: "sm" as const, label: "Header Navigation", type: "header" as const },
          { height: "lg" as const, label: "Main Content Area", type: "content" as const },
          { height: "sm" as const, label: "Footer", type: "footer" as const }
        ]
      },
      {
        name: "Vue Mobile",
        sections: [
          { height: "sm" as const, label: "Header", type: "header" as const },
          { height: "md" as const, label: "Featured Content", type: "content" as const },
          { height: "md" as const, label: "Call to Action", type: "action" as const },
          { height: "sm" as const, label: "Footer", type: "footer" as const }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Concept Système",
    description: "Une architecture robuste et scalable pour supporter la croissance future.",
    features: [
      "Infrastructure modulaire",
      "API bien documentée",
      "Sécurité intégrée",
      "Maintenance simplifiée"
    ],
    colorTheme: "purple" as const,
    mockup: {
      title: "Architecture Système",
      sections: [
        {
          label: "Infrastructure",
          content: "Microservices distribués et résilients\nLoad balancing automatique\nRedondance et failover transparent"
        },
        {
          label: "Sécurité",
          content: "• Authentification multi-niveaux\n• Chiffrement bout-à-bout\n• Audit et monitoring continu"
        }
      ]
    },
    wireframes: [
      {
        name: "Architecture Frontend",
        sections: [
          { height: "md" as const, label: "React/Next.js Layer", type: "header" as const },
          { height: "lg" as const, label: "Component Library", type: "content" as const },
          { height: "md" as const, label: "State Management", type: "content" as const }
        ]
      },
      {
        name: "Architecture Backend",
        sections: [
          { height: "md" as const, label: "API Gateway", type: "header" as const },
          { height: "lg" as const, label: "Services Microservices", type: "content" as const },
          { height: "md" as const, label: "Database Layer", type: "content" as const }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Concept Innovation",
    description: "Des solutions novatrices pour se démarquer sur le marché.",
    features: [
      "Fonctionnalités différenciantes",
      "Expérience utilisateur unique",
      "Technologie de pointe",
      "Évolutivité future"
    ],
    colorTheme: "emerald" as const,
    mockup: {
      title: "Expérience Immersive",
      sections: [
        {
          label: "Interface Avancée",
          content: "Interactions fluides et responsives\nAnimations subtiles et professionnelles\nFeedback utilisateur en temps réel"
        },
        {
          label: "Fonctionnalités",
          content: "• IA intégrée pour recommendations\n• Collaboration temps réel\n• Automatisation intelligente des tâches"
        }
      ]
    },
    wireframes: [
      {
        name: "Interaction Patterns",
        sections: [
          { height: "sm" as const, label: "Gesture Recognition", type: "action" as const },
          { height: "md" as const, label: "Visual Feedback", type: "content" as const },
          { height: "md" as const, label: "Real-time Updates", type: "content" as const }
        ]
      },
      {
        name: "Experience Flow",
        sections: [
          { height: "md" as const, label: "Onboarding", type: "header" as const },
          { height: "lg" as const, label: "Main Experience", type: "content" as const },
          { height: "sm" as const, label: "Analytics", type: "footer" as const }
        ]
      }
    ]
  }
];

const SCENARIOS = [
  {
    conceptId: 1,
    steps: [
      "L'utilisateur accède à la plateforme via son navigateur",
      "Le système charge l'interface en moins de 2 secondes",
      "L'utilisateur navigue entre les sections sans friction",
      "Les données se synchronisent en temps réel",
      "L'utilisateur termine sa tâche avec succès"
    ]
  },
  {
    conceptId: 2,
    steps: [
      "Le système reçoit une requête du client",
      "L'architecture distribue la charge équitablement",
      "Les données sont traitées et validées",
      "La réponse est optimisée pour la performance",
      "Le client reçoit un résultat fiable et cohérent"
    ]
  },
  {
    conceptId: 3,
    steps: [
      "L'utilisateur découvre une nouvelle fonctionnalité",
      "L'interface guide l'utilisateur naturellement",
      "La technologie s'exécute en arrière-plan transparemment",
      "L'utilisateur profite de capacités améliorées",
      "L'expérience crée une valeur tangible"
    ]
  }
];

export default function CoConceptionPage() {
  const [selectedConcept, setSelectedConcept] = useState<typeof CONCEPTS[0] | null>(null);

  const handleGenerate = (conceptId: number) => {
    const concept = CONCEPTS.find(c => c.id === conceptId) || null;
    setSelectedConcept(concept);
  };

  const selectedScenario = selectedConcept
    ? SCENARIOS.find(s => s.conceptId === selectedConcept.id)
    : null;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-900 dark:bg-slate-50" />
              <span className="text-xs font-light tracking-widest text-slate-600 dark:text-slate-400 uppercase">
                Phase 3
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight text-slate-900 dark:text-slate-50">
              Co-conception
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 font-light mt-4">
              Explorez nos concepts innovants et générez des prototypes pour chaque vision
            </p>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Concepts grid */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONCEPTS.map(concept => (
              <div key={concept.id} className="flex flex-col group">
                <ConceptCard {...concept} />
                <button
                  onClick={() => handleGenerate(concept.id)}
                  className={`mt-4 px-6 py-3 rounded-lg font-light text-sm tracking-wide transition-all duration-300 uppercase ${
                    selectedConcept?.id === concept.id
                      ? "bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-950 shadow-lg"
                      : "border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-50 hover:bg-slate-50 dark:hover:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  {selectedConcept?.id === concept.id ? "✓ Sélectionné" : "Générer Prototype"}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Generated prototype and scenario */}
        {selectedConcept && (
          <section className="space-y-12 animate-in fade-in duration-500">
            {/* Divider */}
            <div className="flex items-center gap-4 py-8">
              <div className="flex-1 h-px bg-gradient-to-r from-slate-200 to-transparent dark:from-slate-800" />
              <span className="text-xs font-light tracking-widest text-slate-600 dark:text-slate-400 uppercase px-4">
                Maquettes & Wireframes
              </span>
              <div className="flex-1 h-px bg-gradient-to-l from-slate-200 to-transparent dark:from-slate-800" />
            </div>

            {/* Mockup Screen */}
            <div>
              <MockupScreen
                title={selectedConcept.mockup.title}
                sections={selectedConcept.mockup.sections}
                colorTheme={selectedConcept.colorTheme}
              />
            </div>

            {/* Wireframes */}
            <div>
              <WireframeLayout
                title="Wireframes & Layouts"
                wireframes={selectedConcept.wireframes}
              />
            </div>

            {/* Prototype */}
            <div>
              <div className="flex items-center gap-4 py-6 border-t border-slate-200 dark:border-slate-800 pt-8">
                <div className="flex-1 h-px bg-gradient-to-r from-slate-200 to-transparent dark:from-slate-800" />
                <span className="text-xs font-light tracking-widest text-slate-600 dark:text-slate-400 uppercase px-4">
                  Prototype
                </span>
                <div className="flex-1 h-px bg-gradient-to-l from-slate-200 to-transparent dark:from-slate-800" />
              </div>
              <PrototypeView
                title={selectedConcept.title}
                features={selectedConcept.features}
              />
            </div>

            {/* Scenario */}
            {selectedScenario && (
              <div>
                <ScenarioList steps={selectedScenario.steps} />
              </div>
            )}
          </section>
        )}

        {/* Empty state */}
        {!selectedConcept && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center mb-6">
              <div className="w-5 h-5 border-2 border-slate-300 dark:border-slate-700 border-t-slate-900 dark:border-t-slate-50 rounded-full animate-spin" />
            </div>
            <p className="text-slate-600 dark:text-slate-400 font-light">
              Sélectionnez un concept pour générer un prototype
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 mt-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-light">
            <p>© 2026 Co-conception Platform. Tous droits réservés.</p>
            <p>Conception & Développement</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
