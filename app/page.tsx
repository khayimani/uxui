"use client";

import { useState } from "react";
import { InputForm } from "@/components/InputForm";
import { OutputDisplay } from "@/components/OutputDisplay";
import { UserInput, CompilerOutput } from "@/types";

export default function Home() {
  const [output, setOutput] = useState<CompilerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCompile = async (data: UserInput) => {
    setIsLoading(true);
    setOutput(null); // Reset output on new compile

    try {
      const response = await fetch("/api/compile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Compilation failed");
      }

      const result = await response.json();
      setOutput(result);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to compile design system. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans">
      <div className="container mx-auto px-4 py-12 md:py-24 space-y-16">

        <header className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Aesthetic Compiler
          </h1>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            Translate vague aesthetic intent into a strict, reusable, production-ready UI system.
          </p>
        </header>

        <InputForm onSubmit={handleCompile} isLoading={isLoading} />

        {output && <OutputDisplay output={output} />}

      </div>
    </main>
  );
}
