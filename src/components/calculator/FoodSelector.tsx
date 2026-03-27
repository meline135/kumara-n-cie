import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Food {
  id: string
  name: string
  icon: string
  macros: { carbs: number; proteins: number; fats: number }
}

interface FoodSelectorProps {
  title: string
  foods: Food[]
  selectedFoodId: string
  weight?: number
  onFoodChange: (id: string) => void
  onWeightChange?: (val: number) => void
  isSource: boolean
}

export default function FoodSelector({ title, foods, selectedFoodId, weight, onFoodChange, onWeightChange, isSource }: FoodSelectorProps) {
  return (
    <div className="flex flex-col space-y-3">
      <h2 className="text-lg md:text-xl font-bold text-foreground/90">
        {title}
      </h2>

      <div className="space-y-3 mt-1">
        <Select value={selectedFoodId} onValueChange={onFoodChange}>
          <SelectTrigger className="w-full h-12 md:h-14 text-base glass-input border-white/40 shadow-sm font-medium">
            <SelectValue placeholder="Select a food..." />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {foods.map((food) => (
                <SelectItem key={food.id} value={food.id} className="text-base py-3">
                  <span className="mr-2 text-xl">{food.icon}</span> {food.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        {isSource && onWeightChange !== undefined && (
          <div className="relative mt-2">
            <Input 
              type="number" 
              min="0"
              value={weight || ""} 
              onChange={(e) => onWeightChange(Number(e.target.value))}
              className="pl-4 pr-16 h-12 md:h-14 text-lg font-bold glass-input border-white/40 shadow-sm bg-white/60 dark:bg-black/60"
              placeholder="Weight"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold tracking-wide">g</span>
          </div>
        )}
      </div>
    </div>
  )
}
