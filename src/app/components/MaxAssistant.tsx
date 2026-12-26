"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle, X, Send, Mic, MicOff, Volume2, VolumeX, Ruler, Hammer, Download, FileText } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const TRADES = [
  "Menuiserie",
  "Métallerie",
  "Plomberie",
  "Électricité",
  "Maçonnerie",
  "Peinture",
  "Couverture",
  "Autre",
];

const CHAT_TRADES = ["Général", ...TRADES];

const MATERIALS = [
  "Bois massif",
  "MDF",
  "Multiplex / contreplaqué",
  "Mélaminé",
  "Métal / acier",
  "PVC",
  "Autre",
];

interface Plan {
  w: number;
  h: number;
  d: number;
  trade: string;
  material: string;
}

function PlanSVG({ plan }: { plan: Plan }) {
  const { w, h, d, material, trade } = plan;
  const maxDim = Math.max(w, h, d, 1);
  const scale = 160 / maxDim;
  const W = w * scale;
  const H = h * scale;
  const D = d * scale;

  // Face view (w x h) and top view (w x d)
  const faceX = 40;
  const faceY = 30;
  const topX = 40;
  const topY = faceY + H + 40;

  return (
    <svg viewBox="0 0 360 360" className="w-full h-auto bg-white dark:bg-[#14141f] rounded-lg border border-gray-200 dark:border-[#1e1e30]">
      {/* Face view */}
      <text x={faceX} y={faceY - 8} fontSize="11" fontWeight="600" fill="#4f46e5">Vue de face</text>
      <rect x={faceX} y={faceY} width={W} height={H} fill="none" stroke="#1f2937" strokeWidth="1.5" />
      {/* dimension lines face */}
      <line x1={faceX} y1={faceY + H + 6} x2={faceX + W} y2={faceY + H + 6} stroke="#6b7280" strokeWidth="0.8" />
      <text x={faceX + W / 2} y={faceY + H + 18} fontSize="10" textAnchor="middle" fill="#374151">{w} cm</text>
      <line x1={faceX - 6} y1={faceY} x2={faceX - 6} y2={faceY + H} stroke="#6b7280" strokeWidth="0.8" />
      <text x={faceX - 10} y={faceY + H / 2} fontSize="10" textAnchor="middle" fill="#374151" transform={`rotate(-90 ${faceX - 10} ${faceY + H / 2})`}>{h} cm</text>

      {/* Top view */}
      <text x={topX} y={topY - 8} fontSize="11" fontWeight="600" fill="#4f46e5">Vue de dessus</text>
      <rect x={topX} y={topY} width={W} height={D} fill="none" stroke="#1f2937" strokeWidth="1.5" />
      <line x1={topX} y1={topY + D + 6} x2={topX + W} y2={topY + D + 6} stroke="#6b7280" strokeWidth="0.8" />
      <text x={topX + W / 2} y={topY + D + 18} fontSize="10" textAnchor="middle" fill="#374151">{w} cm</text>
      <line x1={topX - 6} y1={topY} x2={topX - 6} y2={topY + D} stroke="#6b7280" strokeWidth="0.8" />
      <text x={topX - 10} y={topY + D / 2} fontSize="10" textAnchor="middle" fill="#374151" transform={`rotate(-90 ${topX - 10} ${topY + D / 2})`}>{d} cm</text>

      {/* Title block */}
      <text x={180} y={340} fontSize="10" textAnchor="middle" fill="#6b7280">
        {trade} — {material} — Plan technique (dimensions indicatives)
      </text>
    </svg>
  );
}

function cuttingList(plan: Plan): string[] {
  const { w, h, d } = plan;
  return [
    `Panneau haut / bas : ${w} × ${d} cm (×2)`,
    `Panneaux latéraux : ${h} × ${d} cm (×2)`,
    `Panneau arrière : ${w} × ${h} cm (×1)`,
    `Portes : ${Math.round(w / 2)} × ${h} cm (×2)`,
    `Tablette(s) intérieure(s) : ${w - 4} × ${d - 2} cm (×3)`,
  ];
}

export default function MaxAssistant() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"chat" | "plan">("chat");
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Bonjour ! Je suis Max, votre assistant. Je peux vous aider à faire un plan technique à partir de vos dimensions, choisir la matière, et répondre à vos questions. Par quoi on commence ?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [trade, setTrade] = useState("Menuiserie");
  const [chatTrade, setChatTrade] = useState("Général");
  const [material, setMaterial] = useState("MDF");
  const [w, setW] = useState("");
  const [h, setH] = useState("");
  const [d, setD] = useState("");
  const [plan, setPlan] = useState<Plan | null>(null);

  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const speak = useCallback((text: string) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "fr-FR";
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch {}
  }, [voiceEnabled]);

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const newMessages: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages.map((m) => ({ role: m.role, content: m.content })), trade: chatTrade }),
      });
      const data = await res.json();
      const reply = data.reply || data.error || "Désolé, une erreur est survenue.";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      speak(reply);
    } catch {
      const msg = "Erreur de connexion à l'assistant.";
      setMessages((prev) => [...prev, { role: "assistant", content: msg }]);
    } finally {
      setLoading(false);
    }
  }, [messages, loading, chatTrade, speak]);

  const startListening = useCallback(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("La dictée vocale n'est pas supportée. Essayez Chrome ou Brave.");
      return;
    }
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "fr-FR";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }
    setListening(false);
  }, []);

  const generatePlan = useCallback(() => {
    const wn = parseFloat(w);
    const hn = parseFloat(h);
    const dn = parseFloat(d);
    if (!wn || !hn || !dn) {
      alert("Veuillez saisir les trois dimensions (largeur, hauteur, profondeur).");
      return;
    }
    const newPlan: Plan = { w: wn, h: hn, d: dn, trade, material };
    setPlan(newPlan);
    const summary = `Plan généré : ${trade}, ${material}, ${wn} × ${hn} × ${dn} cm.`;
    setMessages((prev) => [...prev, { role: "assistant", content: `J'ai généré le plan technique (${wn}×${hn}×${dn} cm, ${material}). Vous le voyez dans l'onglet "Plan". ${summary}` }]);
    speak(`Plan généré pour ${trade}, ${material}, ${wn} par ${hn} par ${dn} centimètres.`);
  }, [w, h, d, trade, material, speak]);

  const downloadPlan = useCallback(() => {
    if (!plan) return;
    const svg = document.querySelector("[data-plan-svg]")?.outerHTML;
    if (!svg) return;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `plan-${plan.trade}-${plan.w}x${plan.h}x${plan.d}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }, [plan]);

  return (
    <>
      {/* Floating avatar button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 px-3 py-2"
        aria-label="Ouvrir l'assistant Max"
      >
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
          <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
            <circle cx="16" cy="12" r="6" fill="#fff" />
            <circle cx="13" cy="11" r="1.2" fill="#4f46e5" />
            <circle cx="19" cy="11" r="1.2" fill="#4f46e5" />
            <path d="M13 14.5 Q16 17 19 14.5" stroke="#4f46e5" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <rect x="10" y="19" width="12" height="9" rx="3" fill="#fff" />
          </svg>
        </span>
        <span className="hidden sm:inline text-sm font-semibold">Max</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-end sm:justify-end p-0 sm:p-4">
          <div
            className="w-full sm:w-[400px] h-[85vh] sm:h-[620px] bg-white dark:bg-[#14141f] sm:rounded-2xl rounded-t-2xl shadow-2xl border border-gray-200 dark:border-[#1e1e30] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                  <svg viewBox="0 0 32 32" className="w-6 h-6" aria-hidden="true">
                    <circle cx="16" cy="12" r="6" fill="#fff" />
                    <circle cx="13" cy="11" r="1.2" fill="#4f46e5" />
                    <circle cx="19" cy="11" r="1.2" fill="#4f46e5" />
                    <path d="M13 14.5 Q16 17 19 14.5" stroke="#4f46e5" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <p className="font-bold text-sm leading-none">Max</p>
                  <p className="text-[11px] opacity-80">Assistant artisan</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setVoiceEnabled((v) => !v)}
                  className="p-1.5 rounded-lg hover:bg-white/20 transition"
                  title={voiceEnabled ? "Désactiver la voix" : "Activer la voix"}
                >
                  {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/20 transition"
                  aria-label="Fermer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 dark:border-[#1e1e30]">
              <button
                type="button"
                onClick={() => setTab("chat")}
                className={`flex-1 py-2 text-sm font-medium transition ${tab === "chat" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-500 hover:text-gray-700"}`}
              >
                <MessageCircle className="w-4 h-4 inline mr-1" /> Chat
              </button>
              <button
                type="button"
                onClick={() => setTab("plan")}
                className={`flex-1 py-2 text-sm font-medium transition ${tab === "plan" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-500 hover:text-gray-700"}`}
              >
                <Ruler className="w-4 h-4 inline mr-1" /> Plan
              </button>
            </div>

            {tab === "chat" && (
              <div className="px-3 py-2 border-b border-gray-200 dark:border-[#1e1e30] bg-gray-50 dark:bg-[#0f0f1a]">
                <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                  Corps de métier (pour Max)
                  <select
                    value={chatTrade}
                    onChange={(e) => setChatTrade(e.target.value)}
                    className="ml-2 text-xs rounded-lg border border-gray-300 dark:border-[#1e1e30] dark:bg-[#0a0a14] dark:text-gray-100 px-2 py-1"
                  >
                    {CHAT_TRADES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </label>
              </div>
            )}

            {tab === "chat" ? (
              <>
                <div className="flex-1 overflow-y-auto p-3 space-y-3">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap ${
                          m.role === "user"
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-100 dark:bg-[#1a1a2e] dark:text-gray-100 text-gray-800"
                        }`}
                      >
                        {m.content}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 dark:bg-[#1a1a2e] rounded-2xl px-3 py-2 text-sm text-gray-500">Max réfléchit…</div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
                <div className="border-t border-gray-200 dark:border-[#1e1e30] p-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={listening ? stopListening : startListening}
                    className={`p-2 rounded-lg transition ${listening ? "bg-red-100 text-red-600 animate-pulse" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
                    title={listening ? "Arrêter" : "Dicter"}
                  >
                    {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") sendMessage(input); }}
                    placeholder="Écrivez ou dictez…"
                    className="flex-1 text-sm rounded-lg border border-gray-300 dark:border-[#1e1e30] dark:bg-[#0a0a14] dark:text-gray-100 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content || "";
                      const desc = (input.trim() || lastUser || "").trim();
                      const url = `/dashboard/devis/nouveau${desc ? `?description=${encodeURIComponent(desc)}` : ""}`;
                      router.push(url);
                      setOpen(false);
                    }}
                    className="p-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
                    title="Créer un devis à partir de cette conversation"
                  >
                    <FileText className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => sendMessage(input)}
                    disabled={loading || !input.trim()}
                    className="p-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                    Corps de métier
                    <select
                      value={trade}
                      onChange={(e) => setTrade(e.target.value)}
                      className="mt-1 w-full text-sm rounded-lg border border-gray-300 dark:border-[#1e1e30] dark:bg-[#0a0a14] dark:text-gray-100 px-2 py-1.5"
                    >
                      {TRADES.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </label>
                  <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                    Matière
                    <select
                      value={material}
                      onChange={(e) => setMaterial(e.target.value)}
                      className="mt-1 w-full text-sm rounded-lg border border-gray-300 dark:border-[#1e1e30] dark:bg-[#0a0a14] dark:text-gray-100 px-2 py-1.5"
                    >
                      {MATERIALS.map((m) => <option key={m}>{m}</option>)}
                    </select>
                  </label>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                    Largeur (cm)
                    <input value={w} onChange={(e) => setW(e.target.value)} type="number" className="mt-1 w-full text-sm rounded-lg border border-gray-300 dark:border-[#1e1e30] dark:bg-[#0a0a14] dark:text-gray-100 px-2 py-1.5" />
                  </label>
                  <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                    Hauteur (cm)
                    <input value={h} onChange={(e) => setH(e.target.value)} type="number" className="mt-1 w-full text-sm rounded-lg border border-gray-300 dark:border-[#1e1e30] dark:bg-[#0a0a14] dark:text-gray-100 px-2 py-1.5" />
                  </label>
                  <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                    Profondeur (cm)
                    <input value={d} onChange={(e) => setD(e.target.value)} type="number" className="mt-1 w-full text-sm rounded-lg border border-gray-300 dark:border-[#1e1e30] dark:bg-[#0a0a14] dark:text-gray-100 px-2 py-1.5" />
                  </label>
                </div>
                <button
                  type="button"
                  onClick={generatePlan}
                  className="w-full py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold hover:from-indigo-700 hover:to-violet-700 transition flex items-center justify-center gap-2"
                >
                  <Hammer className="w-4 h-4" /> Générer le plan technique
                </button>

                {plan && (
                  <div className="space-y-2">
                    <div data-plan-svg>
                      <PlanSVG plan={plan} />
                    </div>
                    <div className="bg-gray-50 dark:bg-[#0a0a14] rounded-lg p-3">
                      <p className="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1">Liste de pièces (débit)</p>
                      <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-0.5">
                        {cuttingList(plan).map((line, i) => (
                          <li key={i}>• {line}</li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={downloadPlan}
                      className="w-full py-2 rounded-lg border border-indigo-300 text-indigo-600 text-sm font-medium hover:bg-indigo-50 transition flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" /> Télécharger le plan (SVG)
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}