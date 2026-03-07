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

      {/* Boutons */}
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

      {/* Brainstorming */}
      {selectedMethod === 'brainstorming' && (
        <section className="bg-blue-50 p-6 rounded shadow space-y-4">
          <h2 className="text-2xl font-bold">Brainstorming – Méthode manuelle vs Automatisation plateforme</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-200">
                  <th className="border px-4 py-2">Étape</th>
                  <th className="border px-4 py-2">Description manuelle</th>
                  <th className="border px-4 py-2">Automatisation</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr><td className="border px-4 py-2">0</td><td className="border px-4 py-2">—</td><td className="border px-4 py-2">Filtrage automatique des idées hors-sujet, doublons et contenus inappropriés via NLP</td></tr>
                <tr><td className="border px-4 py-2">1</td><td className="border px-4 py-2">Organisation d'une réunion physique avec les participants</td><td className="border px-4 py-2">Création automatique d’un espace d’idéation collaboratif en ligne</td></tr>
                <tr><td className="border px-4 py-2">2</td><td className="border px-4 py-2">Présentation de la problématique</td><td className="border px-4 py-2">Affichage automatique de la description du problème et objectifs</td></tr>
                <tr><td className="border px-4 py-2">3</td><td className="border px-4 py-2">Proposition d'idées manuelles sur post-it</td><td className="border px-4 py-2">Saisie des idées dans le mur digital (Idea Wall)</td></tr>
                <tr><td className="border px-4 py-2">4</td><td className="border px-4 py-2">Collecte des post-it ou notes du facilitateur</td><td className="border px-4 py-2">Enregistrement automatique et affichage en temps réel</td></tr>
                <tr><td className="border px-4 py-2">5</td><td className="border px-4 py-2">Regroupement manuel des idées similaires</td><td className="border px-4 py-2">Algorithme NLP pour fusionner et organiser les idées par catégorie</td></tr>
                <tr><td className="border px-4 py-2">6</td><td className="border px-4 py-2">Discussion et votes manuels</td><td className="border px-4 py-2">Score composite automatique = votes citoyens + analyse IA + commentaires experts</td></tr>
                <tr><td className="border px-4 py-2">7</td><td className="border px-4 py-2">Sélection des meilleures idées par les participants</td><td className="border px-4 py-2">Classement priorisé automatique selon impact, faisabilité et originalité</td></tr>
                <tr><td className="border px-4 py-2">8</td><td className="border px-4 py-2">Rédaction d’un compte-rendu manuel</td><td className="border px-4 py-2">Génération automatique d’un tableau de bord et rapport</td></tr>
              </tbody>
            </table>
          </div>

          <IdeaWall />
        </section>
      )}

      {/* Mind Mapping */}
      {selectedMethod === 'mindmap' && (
        <section className="bg-purple-50 p-6 rounded shadow space-y-4">
          <h2 className="text-2xl font-bold">Mind Mapping – Méthode manuelle vs Automatisation plateforme</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-purple-200">
                  <th className="border px-4 py-2">Étape</th>
                  <th className="border px-4 py-2">Description manuelle</th>
                  <th className="border px-4 py-2">Automatisation</th>
                  <th className="border px-4 py-2">Améliorations possibles</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr><td className="border px-4 py-2">0</td><td className="border px-4 py-2">—</td><td className="border px-4 py-2">Filtrage automatique des idées via NLP</td><td className="border px-4 py-2">Score de pertinence visible sur chaque nœud</td></tr>
                <tr><td className="border px-4 py-2">1</td><td className="border px-4 py-2">Définition du problème central</td><td className="border px-4 py-2">Affichage automatique du problème central</td><td className="border px-4 py-2">Enrichir le nœud avec contexte et statistiques</td></tr>
                <tr><td className="border px-4 py-2">2</td><td className="border px-4 py-2">Identification des thèmes principaux</td><td className="border px-4 py-2">Ajout interactif de branches principales</td><td className="border px-4 py-2">IA peut suggérer automatiquement des catégories</td></tr>
                <tr><td className="border px-4 py-2">3</td><td className="border px-4 py-2">Génération des sous-idées</td><td className="border px-4 py-2">Ajout de sous-branches via formulaire</td><td className="border px-4 py-2">Brainwriting anonyme pour éviter biais de groupe</td></tr>
                <tr><td className="border px-4 py-2">4</td><td className="border px-4 py-2">Organisation des idées</td><td className="border px-4 py-2">Regroupement automatique des idées similaires</td><td className="border px-4 py-2">Score de similarité visible + option manuelle de fusion</td></tr>
                <tr><td className="border px-4 py-2">5</td><td className="border px-4 py-2">Discussion collective</td><td className="border px-4 py-2">Commentaires et suggestions sur chaque nœud</td><td className="border px-4 py-2">Système de mentions et fil de discussion par branche</td></tr>
                <tr><td className="border px-4 py-2">6</td><td className="border px-4 py-2">Évaluation des idées</td><td className="border px-4 py-2">Système de vote / notation</td><td className="border px-4 py-2">Score composite votes+IA+experts + Matrice Impact/Faisabilité</td></tr>
                <tr><td className="border px-4 py-2">7</td><td className="border px-4 py-2">Synthèse des résultats</td><td className="border px-4 py-2">Synthèse visuelle et rapport automatique</td><td className="border px-4 py-2">Heatmap, top 3 idées par catégorie, participants actifs</td></tr>
              </tbody>
            </table>
          </div>

          <MindMap />
        </section>
      )}
    </div>
  )
}