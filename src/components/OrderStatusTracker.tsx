'use client';

import { Check, ChevronRight, PackageCheck } from 'lucide-react';
import { ORDER_STATUS_STEPS, type OrderStatusId } from '@/data/delivery';

interface OrderStatusTrackerProps {
  currentStatus: OrderStatusId;
  onAdvanceStatus?: () => void;
}

export function OrderStatusTracker({
  currentStatus,
  onAdvanceStatus,
}: OrderStatusTrackerProps) {
  const currentIdx = ORDER_STATUS_STEPS.findIndex((s) => s.id === currentStatus);
  const canAdvance =
    Boolean(onAdvanceStatus) &&
    currentIdx >= 0 &&
    currentIdx < ORDER_STATUS_STEPS.length - 1;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <PackageCheck className="h-4 w-4 text-sky-600" />
          <h4 className="text-sm font-bold text-slate-950">Захиалгын төлөв</h4>
        </div>

        {canAdvance && (
          <button
            type="button"
            onClick={onAdvanceStatus}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-sky-500 hover:text-sky-700"
          >
            <span>Дараагийн шат</span>
            <ChevronRight className="h-3 w-3" />
          </button>
        )}
      </div>

      <ol className="mt-4 space-y-3">
        {ORDER_STATUS_STEPS.map((step, idx) => {
          const isCompleted = idx <= currentIdx;
          const isCurrent = idx === currentIdx;
          return (
            <li key={step.id} className="flex items-start gap-3">
              <div
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                  isCompleted
                    ? 'bg-sky-600 text-white'
                    : 'border border-slate-300 bg-slate-50 text-slate-400'
                }`}
              >
                {isCompleted ? <Check className="h-3 w-3" /> : idx + 1}
              </div>
              <div className="min-w-0">
                <div
                  className={`text-xs font-bold ${
                    isCurrent
                      ? 'text-sky-700'
                      : isCompleted
                        ? 'text-slate-950'
                        : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </div>
                <p className="text-[11px] text-slate-500">{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
