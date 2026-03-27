"use client";

import type { FormEvent } from "react";
import { useState } from "react";

import { pickLocalizedText, t } from "@/lib/i18n";
import { runCalculator } from "@/lib/calculators/registry";
import type { CalculationOutput, CalculatorDefinition } from "@/types/calculator";
import type { Locale } from "@/types/i18n";

interface CalculatorFormProps {
  calculator: CalculatorDefinition;
  locale: Locale;
}

function createInitialValues(calculator: CalculatorDefinition) {
  return calculator.inputs.reduce<Record<string, string>>((accumulator, input) => {
    accumulator[input.id] =
      input.defaultValue ?? input.options?.[0]?.value ?? "";
    return accumulator;
  }, {});
}

export function CalculatorForm({ calculator, locale }: CalculatorFormProps) {
  const [values, setValues] = useState<Record<string, string>>(
    createInitialValues(calculator)
  );
  const [result, setResult] = useState<CalculationOutput | null>(null);
  const [error, setError] = useState("");

  function handleChange(id: string, value: string) {
    setValues((current) => ({ ...current, [id]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    try {
      const output = runCalculator({
        formulaKey: calculator.formulaKey,
        locale,
        values
      });
      setResult(output);
    } catch (submissionError) {
      setResult(null);
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : locale === "ko"
            ? "계산 중 오류가 발생했습니다."
            : "An error occurred while calculating."
      );
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <form className="card p-6" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          {calculator.inputs.map((input) => (
            <label key={input.id} className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-900">
                {pickLocalizedText(locale, input.label)}
              </span>
              {input.type === "select" ? (
                <select
                  value={values[input.id] ?? ""}
                  onChange={(event) => handleChange(input.id, event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-0"
                >
                  {input.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {pickLocalizedText(locale, option.label)}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={input.type}
                  min={input.min}
                  max={input.max}
                  step={input.step}
                  value={values[input.id] ?? ""}
                  onChange={(event) => handleChange(input.id, event.target.value)}
                  placeholder={
                    input.placeholder
                      ? pickLocalizedText(locale, input.placeholder)
                      : undefined
                  }
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-0 placeholder:text-slate-400"
                />
              )}
            </label>
          ))}
        </div>
        {error && (
          <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        <button
          type="submit"
          className="mt-5 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
        >
          {t(locale, "calculateButton")}
        </button>
      </form>

      <div className="card p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
          {t(locale, "resultHeading")}
        </p>
        {result ? (
          <div className="mt-4 space-y-4">
            <div>
              <p className="text-sm text-slate-500">
                {pickLocalizedText(locale, calculator.resultLabel)}
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                {result.primaryValue}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">
                {result.interpretationTitle}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {result.interpretation}
              </p>
            </div>
            <p className="text-sm leading-6 text-slate-600">{result.summary}</p>
            {result.details && (
              <ul className="space-y-2 text-sm text-slate-600">
                {result.details.map((detail) => (
                  <li key={detail} className="rounded-xl bg-slate-50 px-3 py-2">
                    {detail}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <p className="mt-4 text-sm leading-6 text-slate-500">
            {locale === "ko"
              ? "입력값을 넣고 계산하면 결과 해석이 이 영역에 표시됩니다."
              : "Enter your values and run the calculator to see an interpreted result here."}
          </p>
        )}
      </div>
    </div>
  );
}
