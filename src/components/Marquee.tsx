import { cn } from "@/lib/utils";

export default function Marquee({ className }: { className?: string }) {
  // Generate fake company names
  const items = Array.from({ length: 20 }).map((_, i) => `Company ${String.fromCharCode(65 + (i % 26))}`);

  return (
    <div className={cn("w-full overflow-hidden bg-gray-50 border-y py-10", className)}>
      <div className="flex w-full animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((item, index) => (
          <div key={index} className="mx-8 text-xl font-bold text-gray-400 uppercase tracking-widest">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}