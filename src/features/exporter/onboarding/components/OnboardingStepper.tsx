'use client';

import { Check } from 'lucide-react';
import type { OnboardingStep } from '../../types/exporter';

interface OnboardingStepperProps {
  steps: OnboardingStep[];
  currentStep: number;
  /** Steps above this are locked until the previous ones are completed. */
  maxStep: number;
  setCurrentStep: (n: number) => void;
}

export default function OnboardingStepper({
  steps,
  currentStep,
  maxStep,
  setCurrentStep,
}: OnboardingStepperProps) {
  return (
    <section className="relative">
      <section className=" sticky top-0  ">
        <header className="mb-5">
          <h2 className="helix-h2">Onboarding</h2>
        </header>
        <article className="flex sticky top-0  flex-col w-full h-fit shrink-0 pb-20 pt-5 gap-6 mb-10 min-[800px]:mb-0 min-[800px]:w-70 border bg-surface rounded border-border p-4">
          {steps.map((s, i) => {
            const locked = i + 1 > maxStep;

            return (
              <button
                key={s.label}
                type="button"
                disabled={locked}
                onClick={() => setCurrentStep(i + 1)}
                className={`flex items-center justify-between gap-3 shrink-0 ${
                  locked ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                }`}
              >
                {/* Step circle */}
                <div className="flex items-center gap-3">
                  <p
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm shrink-0 ${
                      s.done
                        ? 'bg-primary text-bg'
                        : currentStep === i + 1
                          ? 'bg-secondary text-white'
                          : 'bg-surface border border-secondary/30 text-muted'
                    }`}
                  >
                    {i + 1}
                  </p>

                  <p className="text-[13px] font-medium text-text">{s.label}</p>
                </div>
                <div
                  className={`${s.done ? 'bg-green-500' : ' border border-surface'}  p-1 rounded-full`}
                >
                  <Check size={16} color="white" />
                </div>
              </button>
            );
          })}
        </article>
      </section>
    </section>
  );
}
