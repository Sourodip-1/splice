'use client';

import React, { useState } from 'react';
import { Check, ArrowRight, Code2, Terminal, Shield, Globe } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: () => void;
}

const ROLES = [
  'Full-Stack Engineer',
  'AI Systems Engineer',
  'DevOps / SRE',
  'Security Researcher',
  'Engineering Lead',
  'Indie Developer / Founder',
];

const ENVIRONMENTS = [
  'Cursor',
  'Claude Desktop',
  'Google Antigravity',
  'VS Code',
  'Terminal CLI',
];

const GOALS = [
  'Braid multiple MCPs into lean Code Mode tools',
  'Cut 80k token bloat down to <1.5k tokens',
  'Discover and save community MCP servers',
  'Publish and share our custom internal MCPs',
];

const CATEGORIES = [
  'Developer Tools',
  'DevOps & Cloud',
  'Security & Auth',
  'Databases',
  'Communication',
  'AI & ML',
];

export function OnboardingModal({ isOpen, onComplete }: OnboardingModalProps) {
  const { user } = useAuth();
  const [step, setStep] = useState<number>(1);
  const [selectedRole, setSelectedRole] = useState<string>(ROLES[0]);
  const [selectedEnvs, setSelectedEnvs] = useState<string[]>(['Cursor', 'Google Antigravity']);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([GOALS[0], GOALS[1]]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Developer Tools', 'DevOps & Cloud']);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const toggleEnv = (env: string) => {
    setSelectedEnvs((prev) =>
      prev.includes(env) ? prev.filter((e) => e !== env) : [...prev, env]
    );
  };

  const toggleGoal = (goal: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    try {
      await fetch('/api/user/preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: selectedRole,
          environments: selectedEnvs,
          goals: selectedGoals,
          categories: selectedCategories,
        }),
      });
      onComplete();
    } catch (err) {
      console.error('Failed to save onboarding preferences:', err);
      onComplete();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-xl rounded-2xl border border-achromatic-border bg-achromatic-surface p-6 sm:p-8 shadow-2xl">
        {/* Step Indicator */}
        <div className="flex items-center justify-between pb-6 border-b border-achromatic-border">
          <div className="text-saffron font-mono text-xs font-semibold">
            <span>Step {step} of 4</span>
          </div>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all ${
                  s === step
                    ? 'w-6 bg-saffron'
                    : s < step
                    ? 'w-3 bg-achromatic-ink'
                    : 'w-3 bg-achromatic-border'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: ROLE */}
        {step === 1 && (
          <div className="py-6 space-y-4">
            <div>
              <h2 className="font-editorial text-2xl text-achromatic-ink font-normal tracking-tight">
                What best describes your primary role?
              </h2>
              <p className="font-sans text-xs text-achromatic-muted mt-1">
                We will personalize your MCP discovery feed and workspace recommendations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {ROLES.map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className={`p-3.5 rounded-xl border text-left text-xs font-mono transition cursor-pointer flex items-center justify-between ${
                    selectedRole === role
                      ? 'border-saffron bg-saffron/10 text-saffron font-semibold'
                      : 'border-achromatic-border bg-achromatic-bg text-achromatic-ink hover:border-achromatic-ink/40'
                  }`}
                >
                  <span>{role}</span>
                  {selectedRole === role && <Check className="w-4 h-4 text-saffron shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: CODING ENVIRONMENTS */}
        {step === 2 && (
          <div className="py-6 space-y-4">
            <div>
              <h2 className="font-editorial text-2xl text-achromatic-ink font-normal tracking-tight">
                Which coding agents or IDEs do you use?
              </h2>
              <p className="font-sans text-xs text-achromatic-muted mt-1">
                We format 1-click config files and CLI arguments for your active setups.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {ENVIRONMENTS.map((env) => {
                const selected = selectedEnvs.includes(env);
                return (
                  <button
                    key={env}
                    type="button"
                    onClick={() => toggleEnv(env)}
                    className={`p-3.5 rounded-xl border text-left text-xs font-mono transition cursor-pointer flex items-center justify-between ${
                      selected
                        ? 'border-saffron bg-saffron/10 text-saffron font-semibold'
                        : 'border-achromatic-border bg-achromatic-bg text-achromatic-ink hover:border-achromatic-ink/40'
                    }`}
                  >
                    <span>{env}</span>
                    {selected && <Check className="w-4 h-4 text-saffron shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: GOALS */}
        {step === 3 && (
          <div className="py-6 space-y-4">
            <div>
              <h2 className="font-editorial text-2xl text-achromatic-ink font-normal tracking-tight">
                What is your main goal with Splice?
              </h2>
              <p className="font-sans text-xs text-achromatic-muted mt-1">
                Select all that apply to help us configure your dashboard.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              {GOALS.map((goal) => {
                const selected = selectedGoals.includes(goal);
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => toggleGoal(goal)}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs font-sans transition cursor-pointer flex items-center justify-between ${
                      selected
                        ? 'border-saffron bg-saffron/10 text-saffron font-medium'
                        : 'border-achromatic-border bg-achromatic-bg text-achromatic-ink hover:border-achromatic-ink/40'
                    }`}
                  >
                    <span>{goal}</span>
                    {selected && <Check className="w-4 h-4 text-saffron shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: CATEGORIES */}
        {step === 4 && (
          <div className="py-6 space-y-4">
            <div>
              <h2 className="font-editorial text-2xl text-achromatic-ink font-normal tracking-tight">
                Select your focus areas
              </h2>
              <p className="font-sans text-xs text-achromatic-muted mt-1">
                Pick the categories of MCP servers you integrate most often.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
              {CATEGORIES.map((cat) => {
                const selected = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`p-3 rounded-xl border text-center text-xs font-mono transition cursor-pointer ${
                      selected
                        ? 'border-saffron bg-saffron/10 text-saffron font-semibold'
                        : 'border-achromatic-border bg-achromatic-bg text-achromatic-muted hover:text-achromatic-ink'
                    }`}
                  >
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="pt-6 border-t border-achromatic-border flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 rounded-xl border border-achromatic-border text-xs font-mono text-achromatic-muted hover:text-achromatic-ink hover:bg-achromatic-bg transition cursor-pointer"
            >
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-saffron bg-saffron text-white text-xs font-mono font-medium hover:bg-saffron/90 transition cursor-pointer shadow-xs"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl border border-saffron bg-saffron text-white text-xs font-mono font-medium hover:bg-saffron/90 transition cursor-pointer shadow-xs disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Personalizing...' : 'Enter Dashboard'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

