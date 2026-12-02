import { useState } from 'react';
import {
  Activity,
  BellRing,
  BookOpen,
  Brain,
  Check,
  Database,
  GitBranch,
  Layers,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [selectedModel, setSelectedModel] = useState<'lr' | 'dt'>('lr');
  const [activeEduNode, setActiveEduNode] = useState(1);
  const [checkedSlots, setCheckedSlots] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: false,
  });

  if (type === 'titanic') {
    const features = [
      {
        label: 'Passenger Class',
        tag: 'Feature 01',
        note: 'Encoded ordinal class feature from passenger manifest',
        accent: 'bg-[#35D5FF]',
      },
      {
        label: 'Age Distribution',
        tag: 'Feature 02',
        note: 'Handled missing age values during preprocessing',
        accent: 'bg-[#9B6CFF]',
      },
      {
        label: 'Gender Encoding',
        tag: 'Feature 03',
        note: 'Converted categorical gender values for modeling',
        accent: 'bg-[#C8B2FF]',
      },
    ];

    return (
      <div className="relative overflow-hidden rounded-2xl border border-[#35D5FF]/25 bg-[#080B16]/85 p-5">
        <div className="flex items-center justify-between font-mono text-[11px] text-[#8AE8FF]">
          <span className="inline-flex items-center gap-1.5">
            <Database className="h-3.5 w-3.5" />
            891 Passenger Records
          </span>
          <span className="rounded-full border border-[#35D5FF]/30 bg-[#35D5FF]/10 px-2.5 py-0.5 text-[10px]">
            Interactive Schematic
          </span>
        </div>

        {/* Predictor Feature Visual */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {features.map((f, idx) => {
            const active = selectedFeature === idx;
            return (
              <button
                key={f.label}
                type="button"
                onClick={() => setSelectedFeature(idx)}
                className={`rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-[#35D5FF]/60 bg-[#142038]'
                    : 'border-white/[0.07] bg-[#101626]/80 hover:border-[#9B6CFF]/40'
                }`}
              >
                <div className="font-mono text-[10px] text-[#6B7A99]">{f.tag}</div>
                <div className="mt-1 text-xs font-semibold text-[#F8FAFF]">{f.label}</div>
                <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className={`h-full rounded-full ${f.accent} transition-all duration-300 ${
                      active ? 'w-full opacity-100' : 'w-2/3 opacity-70'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-[11px] text-[#9BA8C4]">
          {features[selectedFeature].note}
        </p>

        {/* Model Comparison Switcher */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#101626]/65 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <GitBranch className="h-3.5 w-3.5 text-[#9B6CFF]" />
            <button
              type="button"
              onClick={() => setSelectedModel('lr')}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                selectedModel === 'lr'
                  ? 'bg-[#9B6CFF]/25 text-[#F8FAFF]'
                  : 'text-[#9BA8C4] hover:text-[#F8FAFF]'
              }`}
            >
              Logistic Regression
            </button>
            <button
              type="button"
              onClick={() => setSelectedModel('dt')}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                selectedModel === 'dt'
                  ? 'bg-[#35D5FF]/20 text-[#F8FAFF]'
                  : 'text-[#9BA8C4] hover:text-[#F8FAFF]'
              }`}
            >
              Decision Tree
            </button>
          </div>
          <div className="font-mono text-[10px] text-[#35D5FF]">
            {selectedModel === 'lr'
              ? 'Evaluated: Accuracy & Confusion Matrix'
              : 'Compared: Accuracy & Confusion Matrix'}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'eduverse') {
    const nodes = [
      {
        icon: BookOpen,
        title: 'Learner Performance Input',
        sub: 'Quiz & topic mastery signals',
      },
      {
        icon: Layers,
        title: 'Recommendation Engine',
        sub: 'AI/ML-informed + rule-based routing',
      },
      {
        icon: Brain,
        title: 'Adapted Learning Module',
        sub: 'Dynamically tailored content sequence',
      },
    ];

    return (
      <div className="relative overflow-hidden rounded-2xl border border-[#9B6CFF]/30 bg-[#080B16]/85 p-5">
        <div className="flex items-center justify-between font-mono text-[11px] text-[#C8B2FF]">
          <span className="inline-flex items-center gap-1.5">
            <Brain className="h-3.5 w-3.5 text-[#9B6CFF]" />
            Adaptive Path Graph
          </span>
          <span className="rounded-full border border-[#9B6CFF]/30 bg-[#9B6CFF]/10 px-2.5 py-0.5 text-[10px]">
            Rule + ML Logic
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {nodes.map((node, idx) => {
            const Icon = node.icon;
            const active = activeEduNode === idx;
            return (
              <button
                key={node.title}
                type="button"
                onClick={() => setActiveEduNode(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                  active
                    ? 'border-[#35D5FF]/50 bg-[#141E38]'
                    : 'border-white/[0.08] bg-[#101626]/80 hover:border-[#9B6CFF]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      active
                        ? 'bg-[#35D5FF]/20 text-[#35D5FF]'
                        : 'bg-[#9B6CFF]/20 text-[#C8B2FF]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-[#F8FAFF]">{node.title}</div>
                    <div className="text-[11px] text-[#9BA8C4]">{node.sub}</div>
                  </div>
                </div>
                <span
                  className={`h-2 w-2 rounded-full ${
                    active ? 'bg-[#35D5FF]' : 'bg-white/15'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Medicare with AI
  const slots = [
    { slot: 'Morning Intake', state: 'Scheduled Data Trigger' },
    { slot: 'Afternoon Intake', state: 'Automated Alert Active' },
    { slot: 'Evening Intake', state: 'Adherence Reminder Queued' },
  ];

  const toggleSlot = (idx: number) => {
    setCheckedSlots((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-[#080B16]/85 p-5">
      <div className="flex items-center justify-between font-mono text-[11px] text-emerald-300">
        <span className="inline-flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5" />
          Adherence Schedule
        </span>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[10px]">
          Click to Toggle Alert
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        {slots.map((item, idx) => {
          const done = Boolean(checkedSlots[idx]);
          return (
            <button
              key={item.slot}
              type="button"
              onClick={() => toggleSlot(idx)}
              className="flex w-full items-center justify-between rounded-xl border border-white/[0.07] bg-[#101626]/80 px-3.5 py-2.5 text-left transition hover:border-emerald-400/40"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${
                    done
                      ? 'bg-emerald-400/20 text-emerald-300'
                      : 'bg-[#35D5FF]/15 text-[#35D5FF]'
                  }`}
                >
                  {done ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <BellRing className="h-3.5 w-3.5" />
                  )}
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#F8FAFF]">{item.slot}</div>
                  <div className="text-[11px] text-[#9BA8C4]">
                    {done ? 'Intake Logged' : item.state}
                  </div>
                </div>
              </div>
              <span
                className={`h-2 w-2 rounded-full ${
                  done ? 'bg-emerald-400' : 'animate-pulse bg-[#35D5FF]'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
