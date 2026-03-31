"use client";
import { useState } from "react";
export default function Home() {
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ bookConcept: "", totalChapters: "", povCharacters: "", subplotCount: "", pacingPreference: "" });
  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setOutput(""); try { const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }); const data = await res.json(); setOutput(data.result || "No output."); } catch { setOutput("Error."); } finally { setLoading(false); } };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setForm({ ...form, [e.target.name]: e.target.value }); };
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-center" style={{ color: "hsl(240deg, 70%, 70%)" }}>📖 Chapter Outline Builder</h1>
        <p className="text-gray-400 text-center mb-8">Generate a structured, beat-by-beat chapter outline for your book</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Book Concept / Premise</label>
            <textarea name="bookConcept" value={form.bookConcept} onChange={handleChange} required rows={3} placeholder="What is your book about? Who is the protagonist, what is their goal, and what stands in their way?"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-400 placeholder-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Total Chapters</label>
            <select name="totalChapters" value={form.totalChapters} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-400">
              <option value="">Select chapter count</option>
              {[8,10,12,15,18,20,22,25,28,30,35,40].map(n => <option key={n} value={n}>{n} chapters</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">POV Characters</label>
            <textarea name="povCharacters" value={form.povCharacters} onChange={handleChange} rows={2} placeholder="Who are your point-of-view characters? (e.g., 'Elara - rogue mage, Kael - knight, POV shifts between them')"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-400 placeholder-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Number of Subplots</label>
            <select name="subplotCount" value={form.subplotCount} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-400">
              <option value="">Select subplot count</option>
              {["No subplots","1 major subplot","2 subplots","3 subplots","4+ subplots"].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Pacing Preference</label>
            <select name="pacingPreference" value={form.pacingPreference} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-400">
              <option value="">Select pacing</option>
              <option value="Fast-paced (short chapters, quick escalation)">Fast-paced (short chapters, quick escalation)</option>
              <option value="Moderate (balanced action and reflection)">Moderate (balanced action and reflection)</option>
              <option value="Slow burn (longer chapters, deep exploration)">Slow burn (longer chapters, deep exploration)</option>
              <option value="Rhythmic (alternating fast/slow)">Rhythmic (alternating fast/slow chapters)</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(240deg, 70%, 60%)" }}>
            {loading ? "Building Outline..." : "Generate Chapter Outline"}
          </button>
        </form>
        {output && <div className="mt-8 bg-gray-800/80 border border-gray-700 rounded-xl p-6"><h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(240deg, 70%, 70%)" }}>Chapter Outline</h2><pre className="whitespace-pre-wrap text-gray-300 text-sm leading-relaxed font-mono">{output}</pre></div>}
      </div>
    </main>
  );
}
