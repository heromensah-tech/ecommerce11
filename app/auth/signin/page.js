"use client";

import { signIn } from "next-auth/react";
import { ArrowRight, Github } from "lucide-react";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-white px-4 py-12">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Ohemaa Styles</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-600">Sign in to manage orders, reviews, and inventory.</p>
        </div>
        <button
          onClick={() => signIn("github")}
          className="flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
        >
          <Github size={18} /> Continue with GitHub <ArrowRight size={16} />
        </button>
        <p className="text-xs text-slate-500">Need access? Ask an admin to add your GitHub account.</p>
      </div>
    </div>
  );
}
