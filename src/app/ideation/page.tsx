'use client'
import { useState } from 'react'
import { Users, Clipboard, PlusCircle, Trash2, ThumbsUp, MessageCircle, Send, ChevronDown, ChevronUp, Lightbulb, ArrowLeft, Sparkles } from 'lucide-react'

/* ─── Global styles injected once ─────────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; }

    .ideation-root {
      font-family: 'DM Sans', sans-serif;
      background: #0a0a0f;
      min-height: 100vh;
      color: #e8e6f0;
    }

    /* Animated gradient orbs background */
    .ideation-root::before {
      content: '';
      position: fixed;
      inset: 0;
      background:
        radial-gradient(ellipse 80% 60% at 20% 10%, rgba(99,60,255,0.12) 0%, transparent 60%),
        radial-gradient(ellipse 60% 50% at 80% 80%, rgba(30,180,220,0.08) 0%, transparent 55%),
        radial-gradient(ellipse 50% 40% at 50% 50%, rgba(160,40,255,0.05) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
    }

    .ideation-content { position: relative; z-index: 1; }

    /* Glass card */
    .glass {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      backdrop-filter: blur(12px);
    }
    .glass-strong {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.12);
      backdrop-filter: blur(20px);
    }

    /* Display font */
    .font-display { font-family: 'DM Serif Display', serif; }

    /* Tag pill */
    .tag-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 14px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    /* Method card hover */
    .method-card {
      transition: transform 0.25s cubic-bezier(.22,1,.36,1), box-shadow 0.25s ease;
      cursor: pointer;
    }
    .method-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 24px 60px rgba(0,0,0,0.5);
    }

    /* Idea card */
    .idea-card {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .idea-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 32px rgba(0,0,0,0.4);
    }

    /* Input field */
    .pro-input {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 12px;
      color: #e8e6f0;
      padding: 12px 16px;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
      width: 100%;
    }
    .pro-input::placeholder { color: rgba(232,230,240,0.3); }
    .pro-input:focus {
      border-color: rgba(99,60,255,0.7);
      background: rgba(99,60,255,0.06);
      box-shadow: 0 0 0 3px rgba(99,60,255,0.12);
    }

    /* Buttons */
    .btn-primary {
      background: linear-gradient(135deg, #6340ff, #9b4dff);
      color: white;
      border: none;
      border-radius: 12px;
      padding: 12px 20px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: opacity 0.2s, transform 0.15s;
      white-space: nowrap;
    }
    .btn-primary:hover { opacity: 0.9; transform: scale(1.02); }
    .btn-primary:disabled { opacity: 0.35; cursor: not-allowed; transform: none; }

    .btn-blue {
      background: linear-gradient(135deg, #1a6fff, #00b4d8);
    }

    .btn-ghost {
      background: rgba(255,255,255,0.06);
      color: rgba(232,230,240,0.7);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 10px;
      padding: 7px 14px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      font-size: 13px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background 0.2s, color 0.2s;
    }
    .btn-ghost:hover { background: rgba(255,255,255,0.1); color: #e8e6f0; }

    .btn-icon {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 9px;
      padding: 7px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
      color: rgba(232,230,240,0.5);
    }
    .btn-icon:hover { background: rgba(239,68,68,0.15); color: #f87171; }

    /* Vote button */
    .btn-vote {
      background: rgba(34,197,94,0.12);
      border: 1px solid rgba(34,197,94,0.2);
      color: #4ade80;
      border-radius: 9px;
      padding: 6px 12px;
      font-weight: 600;
      font-size: 13px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background 0.2s, border-color 0.2s;
    }
    .btn-vote:hover { background: rgba(34,197,94,0.2); border-color: rgba(34,197,94,0.4); }

    /* Comment btn */
    .btn-comment {
      background: rgba(99,102,241,0.1);
      border: 1px solid rgba(99,102,241,0.2);
      color: #a5b4fc;
      border-radius: 9px;
      padding: 6px 12px;
      font-weight: 500;
      font-size: 13px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: background 0.2s;
    }
    .btn-comment:hover { background: rgba(99,102,241,0.18); }

    /* Mind map node */
    .mm-node {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 12px;
      font-weight: 600;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.18s ease;
      border: 2px solid transparent;
      user-select: none;
    }
    .mm-node:hover { transform: scale(1.04); }
    .mm-node-root {
      background: linear-gradient(135deg, #6340ff, #9b4dff);
      color: white;
      font-size: 15px;
      padding: 10px 20px;
      box-shadow: 0 4px 20px rgba(99,60,255,0.35);
    }
    .mm-node-1 {
      background: rgba(99,60,255,0.18);
      border-color: rgba(99,60,255,0.35);
      color: #c4b5fd;
    }
    .mm-node-2 {
      background: rgba(30,180,220,0.1);
      border-color: rgba(30,180,220,0.25);
      color: #7dd3fc;
    }
    .mm-node-3 {
      background: rgba(160,40,255,0.1);
      border-color: rgba(160,40,255,0.2);
      color: #d8b4fe;
    }
    .mm-node-selected {
      box-shadow: 0 0 0 3px rgba(99,60,255,0.5), 0 4px 16px rgba(99,60,255,0.25) !important;
      transform: scale(1.06) !important;
    }

    .mm-line-v { width: 2px; height: 14px; background: rgba(99,60,255,0.25); }
    .mm-line-h { height: 2px; width: 18px; background: rgba(99,60,255,0.25); }

    /* Comment box */
    .comment-bubble {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 10px;
      padding: 10px 12px;
    }

    /* Divider */
    .divider { height: 1px; background: rgba(255,255,255,0.07); }

    /* Scroll */
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 3px; }

    /* Fade in */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .fade-up { animation: fadeUp 0.4s cubic-bezier(.22,1,.36,1) both; }
    .fade-up-1 { animation-delay: 0.05s; }
    .fade-up-2 { animation-delay: 0.12s; }
    .fade-up-3 { animation-delay: 0.2s; }
  `}</style>
)

/* ─── Brainstorming ────────────────────────────────────────────────────────── */
function Brainstorming({ topic = 'Pollution' }: { topic?: string }) {
  const [ideas, setIdeas] = useState<{ text: string; votes: number; comments: { author: string; text: string }[] }[]>([
    { text: 'Installer des filtres industriels avancés', votes: 7, comments: [{ author: 'Alice', text: 'Réalisable à court terme avec des subventions.' }] },
    { text: 'Promouvoir le vélo et les transports doux', votes: 12, comments: [] },
    { text: 'Taxer les émissions carbone des entreprises', votes: 5, comments: [{ author: 'Marc', text: 'Très efficace si couplé à un mécanisme de contrôle.' }] },
  ])
  const [idea, setIdea] = useState('')
  const [openComments, setOpenComments] = useState<Record<number, boolean>>({})
  const [commentTexts, setCommentTexts] = useState<Record<number, string>>({})

  const addIdea = () => {
    if (!idea.trim() || ideas.some(i => i.text === idea)) return
    setIdeas([...ideas, { text: idea, votes: 0, comments: [] }])
    setIdea('')
  }
  const upvote = (idx: number) => {
    const u = [...ideas]; u[idx] = { ...u[idx], votes: u[idx].votes + 1 }; setIdeas(u)
  }
  const removeIdea = (idx: number) => setIdeas(ideas.filter((_, i) => i !== idx))
  const toggleComments = (idx: number) => setOpenComments(p => ({ ...p, [idx]: !p[idx] }))
  const addComment = (idx: number) => {
    const text = (commentTexts[idx] || '').trim()
    if (!text) return
    const u = [...ideas]; u[idx] = { ...u[idx], comments: [...u[idx].comments, { author: 'Vous', text }] }
    setIdeas(u); setCommentTexts(p => ({ ...p, [idx]: '' }))
  }

  return (
    <div className="fade-up">
      {/* Section header */}
      <div style={{ marginBottom: 28 }}>
        <div className="tag-pill fade-up fade-up-1" style={{ background: 'rgba(26,111,255,0.15)', color: '#60a5fa', border: '1px solid rgba(26,111,255,0.25)', marginBottom: 12 }}>
          <Clipboard size={12} /> Brainstorming
        </div>
        <h2 className="font-display fade-up fade-up-2" style={{ fontSize: 28, fontWeight: 400, color: '#f0eeff', margin: '0 0 6px' }}>
          Idées sur : <em style={{ color: '#818cf8' }}>{topic}</em>
        </h2>
        <p className="fade-up fade-up-3" style={{ color: 'rgba(232,230,240,0.45)', fontSize: 14, margin: 0 }}>
          Proposez vos idées, votez pour les meilleures et ouvrez la discussion sous chacune.
        </p>
      </div>

      {/* Input row */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 28 }} className="fade-up fade-up-2">
        <input
          className="pro-input"
          placeholder="✦  Proposez une nouvelle idée..."
          value={idea}
          onChange={e => setIdea(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addIdea()}
        />
        <button className="btn-primary btn-blue" onClick={addIdea}>
          <PlusCircle size={15} /> Ajouter
        </button>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {ideas.map((item, idx) => (
          <div key={idx} className="glass idea-card" style={{ borderRadius: 16, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '18px 18px 14px' }}>
              {/* Rank badge */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{
                  background: 'rgba(99,60,255,0.15)', border: '1px solid rgba(99,60,255,0.25)',
                  color: '#a78bfa', borderRadius: 8, padding: '2px 10px', fontSize: 11, fontWeight: 700,
                }}>#{idx + 1}</span>
                <button className="btn-icon" onClick={() => removeIdea(idx)}>
                  <Trash2 size={13} />
                </button>
              </div>
              <p style={{ fontSize: 15, fontWeight: 500, color: '#e8e6f0', lineHeight: 1.5, margin: '0 0 16px' }}>
                {item.text}
              </p>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button className="btn-vote" onClick={() => upvote(idx)}>
                  <ThumbsUp size={13} /> {item.votes}
                </button>
                <button className="btn-comment" onClick={() => toggleComments(idx)} style={{ marginLeft: 'auto' }}>
                  <MessageCircle size={13} /> {item.comments.length}
                  {openComments[idx] ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                </button>
              </div>
            </div>

            {/* Discussion */}
            {openComments[idx] && (
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '14px 18px', background: 'rgba(0,0,0,0.2)' }}>
                <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(232,230,240,0.3)', marginBottom: 10 }}>Discussion</p>
                {item.comments.length === 0 && (
                  <p style={{ fontSize: 13, color: 'rgba(232,230,240,0.3)', fontStyle: 'italic', marginBottom: 10 }}>Aucun commentaire pour l'instant.</p>
                )}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
                  {item.comments.map((c, ci) => (
                    <div key={ci} className="comment-bubble">
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#818cf8' }}>{c.author}</span>
                      <p style={{ fontSize: 13, color: 'rgba(232,230,240,0.75)', margin: '4px 0 0', lineHeight: 1.5 }}>{c.text}</p>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    className="pro-input"
                    style={{ fontSize: 13, padding: '9px 13px' }}
                    placeholder="Votre commentaire..."
                    value={commentTexts[idx] || ''}
                    onChange={e => setCommentTexts(p => ({ ...p, [idx]: e.target.value }))}
                    onKeyDown={e => e.key === 'Enter' && addComment(idx)}
                  />
                  <button className="btn-primary" style={{ padding: '9px 14px' }} onClick={() => addComment(idx)}>
                    <Send size={13} />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Mind Mapping ─────────────────────────────────────────────────────────── */
type MindNode = { id: string; text: string; children: MindNode[] }

function MindMapping({ topic = 'Pollution' }: { topic?: string }) {
  const [nodes, setNodes] = useState<MindNode[]>([{
    id: 'central', text: topic, children: [
      { id: 'n1', text: 'Sources', children: [{ id: 'n1a', text: 'Industrie', children: [] }, { id: 'n1b', text: 'Transport', children: [] }] },
      { id: 'n2', text: 'Conséquences', children: [{ id: 'n2a', text: 'Santé publique', children: [] }, { id: 'n2b', text: 'Biodiversité', children: [] }] },
      { id: 'n3', text: 'Solutions', children: [{ id: 'n3a', text: 'Énergies renouvelables', children: [] }] },
    ]
  }])
  const [selectedId, setSelectedId] = useState<string>('central')
  const [newText, setNewText] = useState('')

  const findNode = (list: MindNode[], id: string): MindNode | null => {
    for (const n of list) { if (n.id === id) return n; const f = findNode(n.children, id); if (f) return f }
    return null
  }
  const addChild = () => {
    if (!selectedId || !newText.trim()) return
    const newNode: MindNode = { id: Date.now().toString(), text: newText.trim(), children: [] }
    const addToNode = (n: MindNode): MindNode =>
      n.id === selectedId ? { ...n, children: [...n.children, newNode] } : { ...n, children: n.children.map(addToNode) }
    setNodes(prev => prev.map(addToNode)); setNewText('')
  }
  const deleteNode = (targetId: string) => {
    const rm = (list: MindNode[]): MindNode[] => list.filter(n => n.id !== targetId).map(n => ({ ...n, children: rm(n.children) }))
    setNodes(prev => rm(prev)); if (selectedId === targetId) setSelectedId('central')
  }

  const nodeClass = (depth: number) => depth === 0 ? 'mm-node mm-node-root' : depth === 1 ? 'mm-node mm-node-1' : depth === 2 ? 'mm-node mm-node-2' : 'mm-node mm-node-3'

  const renderTree = (node: MindNode, depth = 0): JSX.Element => (
    <div key={node.id} style={{ display: 'flex', flexDirection: 'column', marginLeft: depth === 0 ? 0 : 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 4 }}>
        {depth > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 14 }}>
            <div className="mm-line-v" />
            <div className="mm-line-h" />
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '5px 0' }}>
          <div
            className={`${nodeClass(depth)} ${selectedId === node.id ? 'mm-node-selected' : ''}`}
            onClick={() => setSelectedId(node.id)}
          >
            {node.text}
          </div>
          {node.id !== 'central' && (
            <button className="btn-icon" style={{ padding: 5 }} onClick={() => deleteNode(node.id)}>
              <Trash2 size={12} />
            </button>
          )}
        </div>
      </div>
      {node.children.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', marginLeft: depth === 0 ? 12 : 38 }}>
          {node.children.map(c => renderTree(c, depth + 1))}
        </div>
      )}
    </div>
  )

  const selectedNode = findNode(nodes, selectedId)

  return (
    <div className="fade-up">
      {/* Section header */}
      <div style={{ marginBottom: 28 }}>
        <div className="tag-pill fade-up fade-up-1" style={{ background: 'rgba(99,60,255,0.15)', color: '#a78bfa', border: '1px solid rgba(99,60,255,0.25)', marginBottom: 12 }}>
          <Sparkles size={12} /> Mind Mapping
        </div>
        <h2 className="font-display fade-up fade-up-2" style={{ fontSize: 28, fontWeight: 400, color: '#f0eeff', margin: '0 0 6px' }}>
          Carte mentale : <em style={{ color: '#a78bfa' }}>{topic}</em>
        </h2>
        <p className="fade-up fade-up-3" style={{ color: 'rgba(232,230,240,0.45)', fontSize: 14, margin: 0 }}>
          Cliquez sur un nœud pour le sélectionner, puis enrichissez la carte avec de nouveaux embranchements.
        </p>
      </div>

      {/* Input row */}
      <div className="glass-strong fade-up fade-up-2" style={{ borderRadius: 16, padding: '14px 18px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <span style={{ fontSize: 13, color: 'rgba(232,230,240,0.45)' }}>Ajouter sous</span>
          <span style={{
            background: 'rgba(99,60,255,0.2)', border: '1px solid rgba(99,60,255,0.35)',
            color: '#c4b5fd', borderRadius: 9, padding: '4px 12px', fontSize: 13, fontWeight: 600,
          }}>
            {selectedNode?.text ?? '—'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 10, flex: 1, minWidth: 200 }}>
          <input
            className="pro-input"
            placeholder="Nom du nouveau nœud..."
            value={newText}
            onChange={e => setNewText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addChild()}
          />
          <button className="btn-primary" onClick={addChild} disabled={!selectedId || !newText.trim()}>
            <PlusCircle size={15} /> Ajouter
          </button>
        </div>
      </div>

      {/* Tree canvas */}
      <div className="glass" style={{ borderRadius: 20, padding: '28px 24px', overflowX: 'auto', minHeight: 200 }}>
        {nodes.map(n => renderTree(n, 0))}
      </div>
      <p style={{ fontSize: 12, color: 'rgba(232,230,240,0.25)', textAlign: 'center', marginTop: 12 }}>
        ✦ Cliquez sur un nœud pour le sélectionner · Entrée pour ajouter rapidement
      </p>
    </div>
  )
}

/* ─── Page principale ──────────────────────────────────────────────────────── */
export default function IdeationPage() {
  const [selected, setSelected] = useState<'none' | 'brainstorming' | 'mindmap'>('none')
  const topic = 'Pollution'

  return (
    <div className="ideation-root">
      <GlobalStyles />
      <div className="ideation-content" style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 24px 80px' }}>

        {/* ── Hero ── */}
        {selected === 'none' && (
          <>
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <div className="tag-pill fade-up" style={{ background: 'rgba(99,60,255,0.12)', color: '#a78bfa', border: '1px solid rgba(99,60,255,0.2)', marginBottom: 20 }}>
                <Lightbulb size={12} /> Idéation Collaborative
              </div>
              <h1 className="font-display fade-up fade-up-1" style={{ fontSize: 'clamp(36px, 6vw, 58px)', fontWeight: 400, lineHeight: 1.1, color: '#f0eeff', margin: '0 0 20px' }}>
                Explorer le sujet :<br />
                <em style={{ background: 'linear-gradient(135deg, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {topic}
                </em>
              </h1>
              <p className="fade-up fade-up-2" style={{ color: 'rgba(232,230,240,0.5)', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>
                Choisissez une méthodologie pour générer, structurer et prioriser vos idées collectivement.
              </p>
            </div>

            {/* Method cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 760, margin: '0 auto' }}>

              {/* Brainstorming */}
              <div
                className="method-card glass-strong fade-up fade-up-2"
                style={{ borderRadius: 24, padding: '40px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
                onClick={() => setSelected('brainstorming')}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #1a6fff, #00b4d8)' }} />
                <div style={{ width: 64, height: 64, borderRadius: 18, background: 'rgba(26,111,255,0.15)', border: '1px solid rgba(26,111,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                  <Clipboard size={28} color="#60a5fa" />
                </div>
                <h2 className="font-display" style={{ fontSize: 24, fontWeight: 400, color: '#e8e6f0', margin: '0 0 10px' }}>Brainstorming</h2>
                <p style={{ fontSize: 14, color: 'rgba(232,230,240,0.45)', lineHeight: 1.6, margin: '0 0 24px' }}>
                  Proposez librement des idées, votez pour les meilleures et échangez dans un espace de discussion dédié.
                </p>
                <div style={{ background: 'rgba(26,111,255,0.12)', border: '1px solid rgba(26,111,255,0.25)', color: '#60a5fa', borderRadius: 10, padding: '8px 20px', fontSize: 13, fontWeight: 600 }}>
                  Démarrer →
                </div>
              </div>

              {/* Mind Mapping */}
              <div
                className="method-card glass-strong fade-up fade-up-3"
                style={{ borderRadius: 24, padding: '40px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
                onClick={() => setSelected('mindmap')}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #6340ff, #c084fc)' }} />
                <div style={{ width: 64, height: 64, borderRadius: 18, background: 'rgba(99,60,255,0.15)', border: '1px solid rgba(99,60,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                  <Users size={28} color="#a78bfa" />
                </div>
                <h2 className="font-display" style={{ fontSize: 24, fontWeight: 400, color: '#e8e6f0', margin: '0 0 10px' }}>Mind Mapping</h2>
                <p style={{ fontSize: 14, color: 'rgba(232,230,240,0.45)', lineHeight: 1.6, margin: '0 0 24px' }}>
                  Structurez vos idées en arbre visuel interactif avec des nœuds et sous-nœuds hiérarchiques.
                </p>
                <div style={{ background: 'rgba(99,60,255,0.12)', border: '1px solid rgba(99,60,255,0.25)', color: '#a78bfa', borderRadius: 10, padding: '8px 20px', fontSize: 13, fontWeight: 600 }}>
                  Démarrer →
                </div>
              </div>
            </div>
          </>
        )}

        {/* ── Active tool ── */}
        {selected !== 'none' && (
          <>
            {/* Topbar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 40 }}>
              <button className="btn-ghost" onClick={() => setSelected('none')}>
                <ArrowLeft size={14} /> Changer de méthode
              </button>
              <div className="tag-pill" style={{ background: 'rgba(232,230,240,0.05)', color: 'rgba(232,230,240,0.35)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <Lightbulb size={11} /> {topic}
              </div>
            </div>

            {selected === 'brainstorming' && <Brainstorming topic={topic} />}
            {selected === 'mindmap' && <MindMapping topic={topic} />}
          </>
        )}
      </div>
    </div>
  )
}