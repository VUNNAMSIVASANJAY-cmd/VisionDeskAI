import { Camera, Brain, FileText, BarChart3 } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Camera,
      title: "Computer Vision",
      description: "Detect PPE violations and workplace hazards."
    },
    {
      icon: FileText,
      title: "Document AI",
      description: "Analyze safety manuals and reports."
    },
    {
      icon: Brain,
      title: "AI Assistant",
      description: "Ask questions using RAG and Gemini."
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "Visualize workplace insights."
    }
  ];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-5xl font-bold">
          Platform Features
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-800 bg-slate-900 p-6"
              >
                <Icon className="mb-4 text-blue-500" size={40} />

                <h3 className="mb-2 text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}