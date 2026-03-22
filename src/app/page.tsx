'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function ContentBriefPage() {
  const [form, setForm] = useState({
    keyword: '',
    title: '',
    wordCount: '1500',
    competingUrls: '',
    brandVoice: '',
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `You are an expert content strategist and SEO writer. Generate a detailed content brief based on:

**Target Keyword:** ${form.keyword}
**Article Title:** ${form.title}
**Target Word Count:** ${form.wordCount}
**Competing URLs to Outrank:** ${form.competingUrls}
**Brand Voice:** ${form.brandVoice}

Provide a complete content brief including:
1. Article overview and goal
2. Target audience description
3. Recommended structure with H2/H3 headings
4. Key points to cover in each section
5. Target keyword placements (intro, headings, body, conclusion)
6. Competitor content gaps to exploit
7. Word count breakdown per section
8. Style and tone guidelines
9. Internal linking opportunities
10. CTA recommendations
11. E-E-A-T signals to incorporate
12. Questions to answer for featured snippet potential`,
      }),
    });
    const data = await res.json();
    setOutput(data.result || 'Error generating content brief.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
            AI Content Brief Generator
          </h1>
          <p className="text-slate-400 mt-2">Generate detailed content briefs with sections, keyword placements, and style guidelines</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-violet-300">Brief Inputs</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Target Keyword</label>
                <input
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm"
                  placeholder="e.g., best project management software"
                  value={form.keyword}
                  onChange={e => setForm({ ...form, keyword: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Article Title</label>
                <input
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm"
                  placeholder="e.g., The Ultimate Guide to Project Management Software in 2026"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Target Word Count</label>
                <select
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm"
                  value={form.wordCount}
                  onChange={e => setForm({ ...form, wordCount: e.target.value })}
                >
                  <option value="800">~800 words (Short)</option>
                  <option value="1500">~1,500 words (Medium)</option>
                  <option value="2500">~2,500 words (Long-form)</option>
                  <option value="4000">~4,000+ words (Comprehensive)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Competing URLs to Outrank</label>
                <textarea
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-20"
                  placeholder="e.g., https://example.com/best-pm-tools, https://example2.com/pm-software"
                  value={form.competingUrls}
                  onChange={e => setForm({ ...form, competingUrls: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Brand Voice & Tone</label>
                <input
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm"
                  placeholder="e.g., Professional yet approachable, data-driven, conversational"
                  value={form.brandVoice}
                  onChange={e => setForm({ ...form, brandVoice: e.target.value })}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-all"
              >
                {loading ? 'Generating Brief...' : 'Generate Content Brief'}
              </button>
            </form>
          </div>
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-violet-300">Generated Brief</h2>
            <div className="prose prose-invert prose-sm max-w-none h-[500px] overflow-y-auto">
              {output ? (
                <div className="text-slate-200 leading-relaxed">
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-slate-500 italic">Your content brief will appear here...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
