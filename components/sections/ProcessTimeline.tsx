interface Step {
  title: string
  desc: string
}

interface ProcessTimelineProps {
  title: string
  steps: Step[]
}

export default function ProcessTimeline({ title, steps }: ProcessTimelineProps) {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <div key={step.title} className="text-center">
            <div className="w-12 h-12 rounded-full bg-brand text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
              {i + 1}
            </div>
            <h3 className="font-semibold text-neutral-900 mb-2">{step.title}</h3>
            <p className="text-sm text-gray-500">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
