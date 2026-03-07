'use client'

import { useState } from 'react'
import IdeaWall from './ideawall'
import MindMap from './mindmap'

export default function IdeationPage() {
  const [selectedMethod, setSelectedMethod] = useState<'brainstorming' | 'mindmap' | null>(null)

  return (
    <div className="p-10 space-y-8">
      <h1 className="text-3xl font-bold mb-6">Étape : Idéation Collaborative</h1>
      <p className="text-gray-700 mb-8">
        Choisissez la méthodologie que vous souhaitez explorer :
        <strong> Brainstorming</strong> ou <strong>Mind Mapping</strong>.
      </p>

      {/* Boutons pour choisir la méthodologie */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setSelectedMethod('brainstorming')}
          className={`px-4 py-2 rounded shadow font-bold ${
            selectedMethod === 'brainstorming'
              ? 'bg-blue-600 text-white'
              : 'bg-blue-100 text-blue-800'
          }`}
        >
          Brainstorming
        </button>

        <button
          onClick={() => setSelectedMethod('mindmap')}
          className={`px-4 py-2 rounded shadow font-bold ${
            selectedMethod === 'mindmap'
              ? 'bg-purple-600 text-white'
              : 'bg-purple-100 text-purple-800'
          }`}
        >
          Mind Mapping
        </button>
      </div>

      {/* Contenu selon le bouton sélectionné */}
      {selectedMethod === 'brainstorming' && (
        <section className="bg-blue-50 p-6 rounded shadow space-y-4">
          <h2 className="text-2xl font-bold">Brainstorming – Méthode manuelle vs Automatisation plateforme</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>0. Modération préalable : La plateforme filtre automatiquement les idées hors-sujet, doublons et contenus inappropriés via NLP avant publication.</li>
            <li>1. Organisation de l'atelier : La plateforme crée automatiquement un espace d'idéation collaboratif lié à la problématique du projet.</li>
            <li>2. Présentation de la problématique : La plateforme affiche la description du problème et les objectifs.</li>
            <li>3. Génération d'idées : Mur digital d'idées (Idea Wall) où chaque idée apparaît sous forme de carte interactive.</li>
            <li>4. Enregistrement et organisation : Toutes les idées sont enregistrées et affichées en temps réel.</li>
            <li>5. Regroupement des idées similaires : Algorithme NLP pour fusionner les doublons et organiser par catégories.</li>
            <li>6. Évaluation des idées : Score composite automatique (votes, analyse IA, commentaires experts).</li>
            <li>7. Sélection des meilleures solutions : Classement priorisé des idées selon faisabilité, impact et originalité.</li>
            <li>8. Synthèse des résultats : Tableau de bord et rapport automatique.</li>
          </ul>

          {/* Mur d'idées interactif */}
          <IdeaWall />
        </section>
      )}

      {selectedMethod === 'mindmap' && (
        <section className="bg-purple-50 p-6 rounded shadow space-y-4">
          <h2 className="text-2xl font-bold">Mind Mapping – Méthode manuelle vs Automatisation plateforme</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>0. Modération préalable : Filtrage automatique via NLP avant ajout à la carte mentale.</li>
            <li>1. Définition du problème central : Affichage automatique du problème central du projet.</li>
            <li>2. Identification des thèmes principaux : Ajout interactif de branches principales autour du problème.</li>
            <li>3. Génération des sous-idées : Ajout de sous-branches via formulaire interactif.</li>
            <li>4. Organisation des idées : Regroupement automatique des idées similaires.</li>
            <li>5. Discussion collective : Commentaires et suggestions sur chaque nœud pour enrichir la carte mentale.</li>
            <li>6. Évaluation des idées : Système de vote / notation des branches les plus pertinentes.</li>
            <li>7. Synthèse des résultats : Synthèse visuelle et rapport d'idéation avec top idées et participants actifs.</li>
          </ul>

          {/* Carte mentale interactive */}
          <MindMap />
        </section>
      )}
    </div>
  )
}