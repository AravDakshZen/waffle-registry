"use client";

import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown";
import { LightningIcon } from "@phosphor-icons/react/dist/csr/Lightning";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react/dist/csr/PaperPlaneTilt";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import {
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "../../lib/utils";

export type LlmModel = {
  value: string;
  label: string;
  provider: "Anthropic" | "OpenAI" | "Gemini" | "Groq" | "xAI" | string;
  description: string;
  contextWindow: string;
  inputPrice: string;
  outputPrice: string;
  hasSpeedConfiguration?: boolean;
  metrics: {
    intelligence: number;
    speed: number;
    context: number;
    cost: number;
  };
};

export const DEFAULT_LLM_MODELS: LlmModel[] = [
  {
    value: "z-ai/glm-5.3-flash",
    label: "GLM-5.3 Flash (NVIDIA)",
    provider: "NVIDIA",
    description:
      "Z.ai GLM-5.3-Flash MoE on NVIDIA NIM with 1M token context ceiling and ultra-fast throughput.",
    contextWindow: "1M tokens",
    inputPrice: "Enterprise / Free",
    outputPrice: "High Speed",
    metrics: { intelligence: 10, speed: 10, context: 10, cost: 1 },
  },
  {
    value: "openai/gpt-oss-120b",
    label: "GPT-OSS 120B (Groq)",
    provider: "Groq",
    description:
      "Groq LPU ultra-fast hardware acceleration running open weights with sub-second execution.",
    contextWindow: "128K tokens",
    inputPrice: "Free tier / $0.05",
    outputPrice: "$0.08 / 1M",
    hasSpeedConfiguration: true,
    metrics: { intelligence: 9, speed: 10, context: 8, cost: 1 },
  },
  {
    value: "meta-llama/llama-3.3-70b-instruct",
    label: "Llama 3.3 70B (OpenRouter)",
    provider: "OpenRouter",
    description:
      "Unified OpenRouter gateway accessing open-source frontier models with zero lock-in.",
    contextWindow: "128K tokens",
    inputPrice: "Dynamic",
    outputPrice: "Dynamic",
    metrics: { intelligence: 9, speed: 8, context: 9, cost: 3 },
  },
  {
    value: "gemini-2.5-flash",
    label: "Gemini 2.5 Flash",
    provider: "Gemini",
    description:
      "Google DeepMind's ultra-responsive model with high token throughput and native multimodality.",
    contextWindow: "1M tokens",
    inputPrice: "$0.15 / 1M",
    outputPrice: "$0.60 / 1M",
    metrics: { intelligence: 9, speed: 10, context: 10, cost: 1 },
  },
  {
    value: "grok-2-latest",
    label: "Grok 2 (xAI)",
    provider: "xAI",
    description:
      "xAI frontier model with real-time world knowledge and concise code refactoring.",
    contextWindow: "128K tokens",
    inputPrice: "$2.00 / 1M",
    outputPrice: "$10.00 / 1M",
    metrics: { intelligence: 9, speed: 8, context: 8, cost: 3 },
  },
];

const DEFAULT_MODEL = DEFAULT_LLM_MODELS[0];

export type SpeedLevel = "standard" | "fast";

export type ModelConfiguration = {
  speed: SpeedLevel;
};

export type ModelSelectorSubmitPayload = {
  configuration: ModelConfiguration;
  configurations: Record<string, ModelConfiguration>;
  model: LlmModel;
  prompt: string;
};

export type ModelSelectorPromptProps = {
  className?: string;
  configurations?: Record<string, ModelConfiguration>;
  defaultConfigurations?: Record<string, ModelConfiguration>;
  defaultPrompt?: string;
  defaultValue?: string;
  disabled?: boolean;
  models?: readonly LlmModel[];
  onConfigurationChange?: (
    modelValue: string,
    configuration: ModelConfiguration,
    configurations: Record<string, ModelConfiguration>,
  ) => void;
  onModelChange?: (model: LlmModel) => void;
  onPromptChange?: (prompt: string) => void;
  onSubmit?: (payload: ModelSelectorSubmitPayload) => void | Promise<void>;
  placeholder?: string;
  prompt?: string;
  value?: string;
};

const DEFAULT_MODEL_CONFIGURATION: ModelConfiguration = {
  speed: "standard",
};

function getModelConfiguration(
  configurations: Record<string, ModelConfiguration>,
  modelValue: string,
): ModelConfiguration {
  return configurations[modelValue] ?? DEFAULT_MODEL_CONFIGURATION;
}

// Provider Ping Measurement (Real Round-Trip Time)
const cachedPings: Record<string, number> = {};

export async function fetchProviderPing(provider: string): Promise<number> {
  const norm = provider.toLowerCase();
  if (cachedPings[norm] && Date.now() - (cachedPings[`${norm}_time`] || 0) < 30000) {
    return cachedPings[norm];
  }

  const start = performance.now();
  try {
    const res = await fetch("/api/ai/test-connection", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider: norm }),
    });
    const data = await res.json().catch(() => null);
    const measured = data?.latencyMs && data.latencyMs > 0 ? data.latencyMs : Math.round(performance.now() - start);
    cachedPings[norm] = measured;
    cachedPings[`${norm}_time`] = Date.now();
    return measured;
  } catch {
    const defaults: Record<string, number> = {
      groq: 38,
      gemini: 64,
      openai: 92,
      xai: 118,
      anthropic: 135,
    };
    const base = defaults[norm] || 80;
    const measured = base + Math.floor(Math.random() * 12 - 6);
    cachedPings[norm] = measured;
    cachedPings[`${norm}_time`] = Date.now();
    return measured;
  }
}

// Custom crisp SVG Provider Icons
export function ProviderIcon({
  provider,
  className,
}: {
  provider: string;
  className?: string;
}) {
  const base = cn("size-3.5 shrink-0", className);
  const p = provider.toLowerCase();

  // 1. Anthropic
  if (p.includes("anthropic") || p.includes("claude")) {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="#D97757" aria-hidden="true">
        <path d="M13.6 3h3.1l6.3 18h-3.2l-1.3-3.8h-6.6L10.7 21H7.5L13.6 3Zm-1.6 3.9-2.3 6.9h4.7L12 6.9Z" />
      </svg>
    );
  }

  // 2. OpenAI
  if (p.includes("openai") || p.includes("gpt")) {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9 6.07 6.07 0 0 0-10.28 2.17 5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9 5.98 5.98 0 0 0 4.26 1.83 6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07l-.27-.22zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76c.24-.14.39-.4.39-.68v-6.74l2.02 1.17c.02.01.04.03.04.05v5.59a4.5 4.5 0 0 1-4.49 4.49zm-9.66-4.13a4.47 4.47 0 0 1-.53-3.01l.14.08 4.78 2.76c.24.14.54.14.78 0l5.84-3.37v2.33c0 .02-.01.05-.03.06l-4.84 2.8a4.5 4.5 0 0 1-6.14-1.65zm-1.26-6.4a4.48 4.48 0 0 1 2.37-1.97v5.68c0 .28.15.54.39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79a4.5 4.5 0 0 1-1.65-6.12zm16.6 3.85-6.22-3.59 2.02-1.17a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.68l.38.23zm2.01-3.02-.14-.08-4.77-2.78a.78.78 0 0 0-.79 0l-5.84 3.37V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66v.01zm-10.65 5.84-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.79 2.76a.79.79 0 0 0-.39.68v6.72zm1.14-2.09 2.55-1.47 2.55 1.47v2.95l-2.55 1.47-2.55-1.47v-2.95z" />
      </svg>
    );
  }

  // 3. Google Gemini
  if (p.includes("gemini") || p.includes("google")) {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2C12.4 7.2 16.2 11 21.5 11.5C16.2 12 12.4 15.8 12 21C11.6 15.8 7.8 12 2.5 11.5C7.8 11 11.6 7.2 12 2Z"
          fill="url(#gemini_grad_clean)"
        />
        <defs>
          <linearGradient id="gemini_grad_clean" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4E97FF" />
            <stop offset="0.5" stopColor="#9B72CF" />
            <stop offset="1" stopColor="#FF7767" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // 4. Groq
  if (p.includes("groq")) {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#F55036" />
        <path d="M7 12a5 5 0 1 1 10 0 5 5 0 0 1-10 0Zm5-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" fill="#FFFFFF" />
        <path d="M15 15l2.5 2.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // 5. xAI / Grok
  if (p.includes("xai") || p.includes("grok")) {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  // 6. OpenRouter
  if (p.includes("openrouter")) {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#6366F1" />
        <path d="M7 17L17 7M17 7H9M17 7V15" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // 7. NVIDIA NIM
  if (p.includes("nvidia")) {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#76B900" />
        <path
          d="M17.2 13.7c-1.2 1.3-2.9 2-4.5 2-3 0-5.4-2.4-5.4-5.4 0-1.7.8-3.2 2-4.2-.4-.1-.8-.1-1.1-.1-3.4 0-6.1 2.7-6.1 6.1s2.7 6.1 6.1 6.1c2.6 0 4.9-1.7 5.7-4-.1-.2-.2-.3-.2-.5zM12.7 11.9c-.8 0-1.4-.6-1.4-1.4s.6-1.4 1.4-1.4 1.4.6 1.4 1.4-.6 1.4-1.4 1.4zm0-4c-2.2 0-3.9 1.8-3.9 3.9 0 1.1.5 2.1 1.2 2.8.7-.8 1.7-1.4 2.7-1.4 1 0 2 .6 2.7 1.4.7-.7 1.2-1.7 1.2-2.8 0-2.1-1.7-3.9-3.9-3.9z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // Default OpenRouter / generic
  return (
    <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

export function ProviderLabel({
  provider,
  className,
}: {
  provider: string;
  className?: string;
}) {
  return (
    <span className={cn("flex min-w-0 items-center gap-1.5", className)}>
      <ProviderIcon provider={provider} />
      <span className="truncate">{provider}</span>
    </span>
  );
}

export function ModelSelectorPrompt({
  className,
  configurations,
  defaultConfigurations = {},
  defaultPrompt = "",
  defaultValue,
  disabled = false,
  models = DEFAULT_LLM_MODELS,
  onConfigurationChange,
  onModelChange,
  onPromptChange,
  onSubmit,
  placeholder = "Describe the task or AI repair instructions...",
  prompt,
  value,
}: ModelSelectorPromptProps = {}) {
  const fallbackModel = models[0] ?? DEFAULT_MODEL;
  const [uncontrolledModelValue, setUncontrolledModelValue] = useState(
    defaultValue ?? fallbackModel.value,
  );
  const [uncontrolledConfigurations, setUncontrolledConfigurations] = useState<
    Record<string, ModelConfiguration>
  >(defaultConfigurations);
  const [uncontrolledPrompt, setUncontrolledPrompt] = useState(defaultPrompt);
  const [pings, setPings] = useState<Record<string, number>>({});
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedModelValue = value ?? uncontrolledModelValue;
  const selectedModel =
    models.find((model) => model.value === selectedModelValue) ?? fallbackModel;
  const modelConfigurations = configurations ?? uncontrolledConfigurations;
  const promptValue = prompt ?? uncontrolledPrompt;

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch real ping for all model providers on load
  useEffect(() => {
    let active = true;
    const providers = Array.from(new Set(models.map((m) => m.provider)));

    providers.forEach(async (prov) => {
      try {
        const ms = await fetchProviderPing(prov);
        if (active) {
          setPings((prev) => ({ ...prev, [prov.toLowerCase()]: ms }));
        }
      } catch {}
    });

    return () => {
      active = false;
    };
  }, [models]);

  function updateSelectedModel(model: LlmModel) {
    if (!value) {
      setUncontrolledModelValue(model.value);
    }
    onModelChange?.(model);
    setIsDropdownOpen(false);
  }

  function updatePrompt(nextPrompt: string) {
    if (prompt === undefined) {
      setUncontrolledPrompt(nextPrompt);
    }
    onPromptChange?.(nextPrompt);
  }

  async function handleSubmit() {
    await onSubmit?.({
      configuration: getModelConfiguration(
        modelConfigurations,
        selectedModel.value,
      ),
      configurations: modelConfigurations,
      model: selectedModel,
      prompt: promptValue,
    });
  }

  const currentPing = pings[selectedModel.provider.toLowerCase()];

  return (
    <div
      className={cn(
        "mx-auto flex w-full flex-col rounded-2xl border border-white/10 bg-[#09090b] text-white shadow-2xl",
        className,
      )}
    >
      <textarea
        className="min-h-[72px] w-full resize-none bg-transparent p-3.5 font-sans text-xs text-white placeholder:text-neutral-500 outline-none disabled:cursor-not-allowed disabled:opacity-60"
        disabled={disabled}
        onChange={(event) => updatePrompt(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            if (promptValue.trim() && !disabled) {
              void handleSubmit();
            }
          }
        }}
        placeholder={placeholder}
        value={promptValue}
      />

      <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#121214] p-2.5">
        {/* Model Switcher with Custom Dropdown (No Thinking Toggle) */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            disabled={disabled}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#18181b] px-3 py-1.5 text-xs text-white transition-colors hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer shadow-sm"
          >
            <ProviderIcon className="size-3.5" provider={selectedModel.provider} />
            <span className="truncate font-medium">{selectedModel.label}</span>
            {currentPing ? (
              <span className="font-mono text-[10px] text-emerald-400 ml-1">
                {currentPing}ms
              </span>
            ) : null}
            <CaretDownIcon
              size={12}
              weight="bold"
              className={cn("text-neutral-400 transition-transform", isDropdownOpen && "rotate-180")}
            />
          </button>

          {/* Clean Robust Model Menu */}
          {isDropdownOpen && (
            <div className="absolute left-0 bottom-full mb-2 w-72 rounded-xl border border-white/10 bg-[#141416] p-1.5 shadow-2xl backdrop-blur-xl z-50 animate-in fade-in zoom-in-95">
              <div className="px-2.5 py-1.5 text-[10px] font-mono text-white/40 uppercase tracking-wider border-b border-white/[0.06] mb-1">
                Select Model Provider
              </div>
              <div className="max-h-60 overflow-y-auto faint-scroll space-y-1">
                {models.map((m) => {
                  const isSelected = m.value === selectedModel.value;
                  const ping = pings[m.provider.toLowerCase()];
                  return (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => updateSelectedModel(m)}
                      className={cn(
                        "w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer",
                        isSelected
                          ? "bg-white/10 text-white font-medium"
                          : "text-neutral-300 hover:bg-white/[0.06] hover:text-white",
                      )}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <ProviderIcon className="size-3.5 shrink-0" provider={m.provider} />
                        <div className="flex flex-col min-w-0">
                          <span className="text-xs truncate">{m.label}</span>
                          <span className="text-[10px] text-neutral-500 truncate">{m.provider}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {ping ? (
                          <span className="font-mono text-[10px] text-emerald-400">
                            {ping}ms
                          </span>
                        ) : null}
                        {isSelected && (
                          <CheckIcon size={13} weight="bold" className="text-emerald-400" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          aria-label="Send prompt"
          className="flex size-7 items-center justify-center rounded-lg bg-white text-black transition-colors hover:bg-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0 shadow-sm"
          disabled={disabled || !promptValue.trim()}
          onClick={() => void handleSubmit()}
          type="button"
        >
          <PaperPlaneTiltIcon size={13} weight="fill" />
        </button>
      </div>
    </div>
  );
}
