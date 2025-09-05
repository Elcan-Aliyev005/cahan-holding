import type React from "react"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface Step {
  id: number
  title: string
  icon: React.ComponentType<{ className?: string }>
}

interface StepperProps {
  steps: Step[]
  currentStep: number
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center space-x-4">
        {steps.map((step, index) => {
          const isCompleted = step.id < currentStep
          const isCurrent = step.id === currentStep
          const IconComponent = step.icon

          return (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn("flex h-12 w-12 items-center justify-center rounded-full border-2 transition-colors", {
                    "border-green-600 bg-green-600 text-white": isCompleted,
                    "border-green-600 bg-white text-green-600": isCurrent,
                    "border-gray-300 bg-white text-gray-400": !isCompleted && !isCurrent,
                  })}
                >
                  {isCompleted ? <Check className="h-6 w-6" /> : <IconComponent className="h-6 w-6" />}
                </div>
                <span
                  className={cn("mt-2 text-sm font-medium", {
                    "text-green-600": isCompleted || isCurrent,
                    "text-gray-500": !isCompleted && !isCurrent,
                  })}
                >
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn("mx-4 h-0.5 w-16 transition-colors", {
                    "bg-green-600": isCompleted,
                    "bg-gray-300": !isCompleted,
                  })}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
