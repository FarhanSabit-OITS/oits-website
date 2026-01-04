import { Check, X } from 'lucide-react'
import { cn } from "@/lib/utils"

interface PricingFeaturesProps {
  features: string[]
  color: "green" | "blue"
}

export default function PricingFeatures({ features, color }: PricingFeaturesProps) {
  const colorClass = color === "green" ? "text-primer-green" : "text-primer-blue"

  return (
    <ul className="space-y-4">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-start gap-3">
          <div className={cn("mt-1 h-5 w-5 shrink-0", color === "green" ? "text-primer-green" : "text-primer-blue")}>
            <Check className="h-5 w-5" />
          </div>
          <span className="text-sm text-gray-600">{feature}</span>
        </li>
      ))}
    </ul>
  )
}