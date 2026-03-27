import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface MacroTabsProps {
  value: "carbs" | "proteins" | "fats"
  onChange: (val: "carbs" | "proteins" | "fats") => void
}

export default function MacroTabs({ value, onChange }: MacroTabsProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-2 mb-2 z-10 relative">
      <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Calculate based on</span>
      <Tabs value={value} onValueChange={onChange as any} className="w-full max-w-md">
        <TabsList className="grid w-full grid-cols-3 h-14 bg-white/50 dark:bg-black/50 backdrop-blur-md rounded-2xl p-1 shadow-sm">
          <TabsTrigger value="carbs" className="rounded-xl font-semibold text-orange-600 dark:text-orange-400 data-[state=active]:bg-primary data-[state=active]:text-white transition-all py-2.5">Carbs</TabsTrigger>
          <TabsTrigger value="proteins" className="rounded-xl font-semibold text-blue-600 dark:text-blue-400 data-[state=active]:bg-blue-600 data-[state=active]:text-white transition-all py-2.5">Proteins</TabsTrigger>
          <TabsTrigger value="fats" className="rounded-xl font-semibold text-yellow-600 dark:text-yellow-400 data-[state=active]:bg-yellow-500 data-[state=active]:text-white transition-all py-2.5">Fats</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
