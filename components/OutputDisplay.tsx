"use client";

import { CompilerOutput } from "@/types";
import { CodeBlock } from "./CodeBlock";

interface OutputDisplayProps {
    output: CompilerOutput | null;
}

export function OutputDisplay({ output }: OutputDisplayProps) {
    if (!output) return null;

    return (
        <div className="space-y-12 w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* 1. Design Intent Summary */}
            <section className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">1. Design Intent</h2>
                <div className="p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 whitespace-pre-line">
                        {output.designIntent}
                    </p>
                </div>
            </section>

            {/* 2. Design Tokens */}
            <section className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">2. Design Tokens</h2>
                <CodeBlock
                    code={JSON.stringify(output.tokens, null, 2)}
                    language="json"
                    filename="tokens.json"
                />
            </section>

            {/* 3. Design Rules */}
            <section className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">3. Design Rules</h2>
                <div className="p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    <ul className="list-disc list-inside space-y-2 text-zinc-700 dark:text-zinc-300">
                        {output.designRules.map((rule, i) => (
                            <li key={i}>{rule}</li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* 4. Tailwind Configuration */}
            <section className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">4. Tailwind Configuration</h2>
                <CodeBlock
                    code={output.tailwindConfig}
                    language="typescript"
                    filename="tailwind.config.ts"
                />
            </section>

            {/* 5. Core UI Components */}
            <section className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">5. Core UI Components</h2>
                <div className="grid gap-8">
                    {Object.entries(output.components).map(([name, code]) => (
                        <div key={name}>
                            <h3 className="text-lg font-semibold mb-2">{name}</h3>
                            <CodeBlock
                                code={code}
                                language="tsx"
                                filename={`components/ui/${name}.tsx`}
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* 6. Sample Page */}
            <section className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">6. Sample Page</h2>
                <CodeBlock
                    code={output.samplePage}
                    language="tsx"
                    filename="app/page.tsx"
                />
            </section>

            {/* 7. Usage Constraints */}
            <section className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">7. Usage Constraints</h2>
                <div className="p-6 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50">
                    <ul className="list-disc list-inside space-y-2 text-red-700 dark:text-red-300">
                        {output.usageConstraints.map((constraint, i) => (
                            <li key={i}>{constraint}</li>
                        ))}
                    </ul>
                </div>
            </section>

        </div>
    );
}
