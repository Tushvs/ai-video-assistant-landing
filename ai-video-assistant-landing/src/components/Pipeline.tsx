export default function Pipeline() {
  const STAGES = [
    {
      label: 'STAGE 01',
      title: 'Transcribe',
      description: 'OpenAI Whisper converts the full video into a timestamped transcript.',
    },
    {
      label: 'STAGE 02',
      title: 'Embed & Index',
      description: 'Sentence Transformers embeds each chunk; ChromaDB stores it for fast semantic search.',
    },
    {
      label: 'STAGE 03',
      title: 'Retrieve & Answer',
      description: 'LangChain retrieves the matching chunk and Mistral AI generates the answer, grounded in that exact segment.',
    },
  ]

  return (
    <section id="pipeline" className="px-6 py-24 md:py-32 max-w-6xl mx-auto">
      <div className="mb-12 md:mb-16">
        <p className="font-mono text-sm font-semibold tracking-widest uppercase text-muted mb-4">
          THE PIPELINE
        </p>
        <h2 className="font-display font-bold text-ink text-3xl md:text-4xl tracking-tight max-w-2xl">
          No magic — just a real retrieval pipeline.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {STAGES.map((stage) => (
          <div
            key={stage.label}
            className="group relative bg-surface border border-border border-t-2 border-t-ink rounded-xl p-6 md:p-8
                       transition-all duration-150 ease-out hover:-translate-y-[2px] hover:border-teal hover:shadow-sm"
          >
            <p className="font-mono text-xs font-semibold tracking-wider text-muted mb-4">
              {stage.label}
            </p>
            <h3 className="font-display font-bold text-ink text-xl mb-3">
              {stage.title}
            </h3>
            <p className="font-body text-base text-inkSoft leading-relaxed">
              {stage.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
