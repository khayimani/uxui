"use client";

import { useState } from "react";
import { UserInput } from "@/types";
import { Loader2 } from "lucide-react";

interface InputFormProps {
    onSubmit: (data: UserInput) => void;
    isLoading: boolean;
}

export function InputForm({ onSubmit, isLoading }: InputFormProps) {
    const [formData, setFormData] = useState<UserInput>({
        projectType: "landing page",
        targetVibe: "",
        keyAdjectives: "",
        referenceProducts: "",
        targetUserState: "",
        avoid: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-2xl mx-auto p-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <div className="space-y-2">
                <h2 className="text-xl font-semibold tracking-tight">Project Parameters</h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Define the aesthetic boundaries for your design system.</p>
            </div>

            <div className="grid gap-6">
                <div className="grid gap-2">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Project Type</label>
                    <select
                        className="flex h-10 w-full items-center justify-between rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus:ring-zinc-300"
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value as any })}
                    >
                        <option value="landing page">Landing Page</option>
                        <option value="simple SaaS UI">Simple SaaS UI</option>
                    </select>
                </div>

                <div className="grid gap-2">
                    <label className="text-sm font-medium leading-none">Target Vibe (Short phrase)</label>
                    <input
                        className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                        placeholder="e.g. Industrial minimalism for data scientists"
                        value={formData.targetVibe}
                        onChange={(e) => setFormData({ ...formData, targetVibe: e.target.value })}
                        required
                    />
                </div>

                <div className="grid gap-2">
                    <label className="text-sm font-medium leading-none">Key Adjectives (3-7 words)</label>
                    <input
                        className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                        placeholder="e.g. Precise, cold, efficient, dense"
                        value={formData.keyAdjectives}
                        onChange={(e) => setFormData({ ...formData, keyAdjectives: e.target.value })}
                        required
                    />
                </div>

                <div className="grid gap-2">
                    <label className="text-sm font-medium leading-none">Reference Products (Optional)</label>
                    <input
                        className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                        placeholder="e.g. Linear, Vercel, Teenage Engineering"
                        value={formData.referenceProducts}
                        onChange={(e) => setFormData({ ...formData, referenceProducts: e.target.value })}
                    />
                </div>

                <div className="grid gap-2">
                    <label className="text-sm font-medium leading-none">Target User State</label>
                    <input
                        className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                        placeholder="e.g. Focused, decisive, relaxed"
                        value={formData.targetUserState}
                        onChange={(e) => setFormData({ ...formData, targetUserState: e.target.value })}
                        required
                    />
                </div>

                <div className="grid gap-2">
                    <label className="text-sm font-medium leading-none">Avoid</label>
                    <input
                        className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                        placeholder="e.g. Round corners, gradients, playful animations"
                        value={formData.avoid}
                        onChange={(e) => setFormData({ ...formData, avoid: e.target.value })}
                        required
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="inline-flex h-10 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90 dark:focus-visible:ring-zinc-300"
            >
                {isLoading ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Compiling System...
                    </>
                ) : (
                    "Compile Design System"
                )}
            </button>
        </form>
    );
}
