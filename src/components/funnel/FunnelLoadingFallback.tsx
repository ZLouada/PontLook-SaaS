import { formCard } from './formStyles';

export default function FunnelLoadingFallback() {
  return (
    <div className="w-full space-y-4">
      <div className={`${formCard} p-5 sm:p-6`}>
        <div className="flex animate-pulse flex-col space-y-3">
          <div className="h-4 w-40 max-w-full rounded-full bg-neutral-200" />
          <div className="h-5 w-64 max-w-full rounded-full bg-neutral-100" />
        </div>
      </div>
      <div className={`${formCard} p-6 sm:p-10`}>
        <div className="flex animate-pulse flex-col space-y-4">
          <div className="h-6 w-48 max-w-full rounded-full bg-neutral-200" />
          <div className="h-4 w-72 max-w-full rounded-full bg-neutral-100" />
          <div className="mt-4 h-40 w-full rounded-2xl bg-neutral-100" />
        </div>
      </div>
    </div>
  );
}
