export default function Stats() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-10 text-center text-4xl font-bold">
          Platform Statistics
        </h2>

        <div className="grid gap-6 md:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-center">
            <h3 className="text-4xl font-bold text-blue-500">98%</h3>
            <p>Detection Accuracy</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-center">
            <h3 className="text-4xl font-bold text-blue-500">24/7</h3>
            <p>Monitoring</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-center">
            <h3 className="text-4xl font-bold text-blue-500">10K+</h3>
            <p>Documents</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-center">
            <h3 className="text-4xl font-bold text-blue-500">AI</h3>
            <p>Insights</p>
          </div>
        </div>
      </div>
    </section>
  );
}