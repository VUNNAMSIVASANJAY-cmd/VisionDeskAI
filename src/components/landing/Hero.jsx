import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="flex min-h-[85vh] flex-col items-center justify-center px-6 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-6xl font-extrabold md:text-7xl"
      >
        AI Workplace Intelligence
      </motion.h1>

      <p className="mt-8 max-w-3xl text-xl text-slate-400">
        Detect workplace safety violations, analyze documents, and
        generate AI-powered insights using Computer Vision,
        RAG and Generative AI.
      </p>

      <div className="mt-10 flex gap-5">
        <Button size="lg">
          Get Started
        </Button>

        <Button variant="outline" size="lg">
          Watch Demo
        </Button>
      </div>
    </section>
  );
}