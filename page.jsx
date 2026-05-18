export default function ViralContentGenerator() { const niches = [ "Wildlife", "Motivation", "Finance", "Fitness", "Facts", "Horror", "Luxury", "AI Tools" ];

const hooks = { Wildlife: [ "This animal can kill in seconds...", "Nature’s deadliest hunter is not who you think.", "The jungle hides a terrifying secret..." ], Motivation: [ "Nobody talks about this success secret.", "If you are broke, watch this till the end.", "Discipline beats motivation every time." ], Finance: [ "Rich people never tell you this.", "₹100 daily can change your future.", "Avoid this money mistake before 30." ], Fitness: [ "This one habit melts fat faster.", "Most people train completely wrong.", "Try this for 7 days and watch the change." ], Facts: [ "This fact sounds fake but is real.", "Scientists still cannot explain this.", "The world hides unbelievable mysteries." ], Horror: [ "He heard footsteps at 3 AM...", "This abandoned place has a dark secret.", "The camera captured something terrifying." ], Luxury: [ "Inside the world’s richest lifestyle.", "This car costs more than a mansion.", "Billionaires spend money differently." ], "AI Tools": [ "This AI tool can replace hours of work.", "Nobody is using this hidden AI website.", "This free AI tool feels illegal to use." ] };

const generateScript = (niche) => { const randomHook = hooks[niche][Math.floor(Math.random() * hooks[niche].length)];

return `${randomHook}\n\n[Scene 1]\nUse dramatic visuals related to ${niche}.\n\n[Voiceover]\nCreate suspense in the first 3 seconds. Keep sentences short and powerful.\n\n[Scene 2]\nReveal a shocking fact or emotional moment.\n\n[Ending]\nAsk viewers to follow for more viral ${niche} content.`;

};

return ( <div className="min-h-screen bg-black text-white p-6 flex items-center justify-center"> <div className="max-w-4xl w-full bg-zinc-900 rounded-3xl shadow-2xl p-8 border border-zinc-800"> <h1 className="text-4xl font-bold mb-3 text-center"> Viral Reel Script Generator </h1>

<p className="text-zinc-400 text-center mb-8">
      Generate faceless viral video scripts and earn using YouTube Shorts, Instagram Reels, or TikTok.
    </p>

    <div className="grid md:grid-cols-2 gap-4">
      {niches.map((niche) => (
        <div
          key={niche}
          className="bg-zinc-800 hover:bg-zinc-700 transition rounded-2xl p-5"
        >
          <h2 className="text-2xl font-semibold mb-3">{niche}</h2>

          <button
            onClick={() => {
              const script = generateScript(niche);
              navigator.clipboard.writeText(script);
              alert("Script copied! Paste it into ChatGPT, Runway, CapCut, or ElevenLabs.");
            }}
            className="bg-white text-black px-4 py-2 rounded-xl font-semibold hover:scale-105 transition"
          >
            Generate Script
          </button>
        </div>
      ))}
    </div>

    <div className="mt-10 bg-zinc-800 rounded-2xl p-6">
      <h3 className="text-2xl font-bold mb-4">How To Earn Money</h3>

      <ul className="space-y-3 text-zinc-300 list-disc ml-5">
        <li>Create viral faceless videos using generated scripts.</li>
        <li>Upload on YouTube Shorts, Instagram Reels, and Facebook.</li>
        <li>Add affiliate links of AI tools in description.</li>
        <li>Monetize YouTube after watch time grows.</li>
        <li>Sell script packs on Fiverr or Telegram.</li>
      </ul>
    </div>

    <div className="mt-8 text-center text-zinc-500 text-sm">
      Free Hosting: Vercel / Netlify / GitHub Pages
    </div>
  </div>
</div>

); }
