import { useState, useMemo, useEffect } from 'react'
import foodsData from './data/foods.json'
import Header from './components/calculator/Header'
import MacroTabs from './components/calculator/MacroTabs'
import FoodSelector from './components/calculator/FoodSelector'
import { Card } from './components/ui/card'
import { ArrowDown } from 'lucide-react'
import verdictImage from './assets/1.png'

type MacroType = "carbs" | "proteins" | "fats"

export default function App() {
  const [activeMacro, setActiveMacro] = useState<MacroType>("carbs")

  // Filter foods according to the selected macro category
  const filteredFoods = useMemo(() => {
    return foodsData.filter(f => f.category === activeMacro)
  }, [activeMacro])

  const [sourceFoodId, setSourceFoodId] = useState<string>(filteredFoods[0].id)
  const [sourceWeight, setSourceWeight] = useState<number>(100)
  const [targetFoodId, setTargetFoodId] = useState<string>(filteredFoods[1]?.id || filteredFoods[0].id)

  // Reset selected foods when switching macro tabs
  useEffect(() => {
    setSourceFoodId(filteredFoods[0].id)
    setTargetFoodId(filteredFoods[1]?.id || filteredFoods[0].id)
    setSourceWeight(100)
  }, [activeMacro, filteredFoods])

  const sourceFood = useMemo(() => foodsData.find(f => f.id === sourceFoodId) || filteredFoods[0], [sourceFoodId, filteredFoods])
  const targetFood = useMemo(() => foodsData.find(f => f.id === targetFoodId) || filteredFoods[0], [targetFoodId, filteredFoods])

  const replacementWeight = useMemo(() => {
    if (!sourceWeight || sourceWeight <= 0) return 0
    const sourceMacroAmount = sourceFood.macros[activeMacro]
    const targetMacroAmount = targetFood.macros[activeMacro]

    if (targetMacroAmount === 0) return 0 // Prevent division by zero

    return Math.round((sourceMacroAmount * sourceWeight) / targetMacroAmount)
  }, [sourceWeight, sourceFood, targetFood, activeMacro])

  const totalSourceMacro = useMemo(() => {
    return ((sourceFood.macros[activeMacro] * sourceWeight) / 100).toFixed(1)
  }, [sourceFood, sourceWeight, activeMacro])

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-zinc-950 font-sans selection:bg-primary/20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-100/50 via-transparent to-sage-100/30 dark:from-orange-950/20 dark:to-emerald-950/20">
      <div className="max-w-xl mx-auto px-4 py-2 md:py-4">
        <Header />

        <main className="mt-1 flex flex-col gap-2 relative">

          <MacroTabs value={activeMacro} onChange={setActiveMacro} />

          <Card className="glass-card p-5 md:p-6 rounded-[2rem] relative z-0 border-white/80 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/40 before:to-white/10 before:-z-10">
            <FoodSelector
              title="Source Food"
              foods={filteredFoods}
              selectedFoodId={sourceFoodId}
              weight={sourceWeight}
              onFoodChange={setSourceFoodId}
              onWeightChange={setSourceWeight}
              isSource={true}
            />
          </Card>

          <div className="flex justify-center -my-8 relative z-10 pointer-events-none">
            <div className="bg-primary text-white p-3 rounded-full shadow-lg border-4 border-[#FDFBF7] dark:border-zinc-950">
              <ArrowDown className="w-6 h-6" />
            </div>
          </div>

          <Card className="glass-card p-5 md:p-6 rounded-[2rem] mt-1 border-primary/20 shadow-[0_8px_30px_rgb(224,90,48,0.06)] bg-white/60 dark:bg-black/40">
            <FoodSelector
              title="Replacement Food"
              foods={filteredFoods}
              selectedFoodId={targetFoodId}
              onFoodChange={setTargetFoodId}
              isSource={false}
            />
          </Card>

          <Card className="mt-4 border-0 bg-gradient-to-br from-primary to-orange-400 text-white rounded-[2rem] p-6 shadow-xl shadow-primary/20 relative overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

            <div className="relative z-10 flex flex-row items-center justify-between gap-4">
              <div className="flex flex-col items-start text-left space-y-2">
                <span className="text-primary-foreground/80 font-medium uppercase tracking-widest text-sm">Verdict</span>

                <div className="text-5xl md:text-6xl font-extrabold tracking-tighter">
                  {replacementWeight} <span className="text-3xl md:text-4xl text-white/80 font-bold tracking-normal">g</span>
                </div>

                <p className="text-lg font-medium text-white leading-tight mt-1">
                  of <span className="font-bold">{targetFood.icon} {targetFood.name}</span>
                </p>

                <div className="mt-3 inline-flex items-center justify-start bg-black/10 backdrop-blur-md rounded-xl px-4 py-2">
                  <span className="text-sm font-medium">
                    Matches <span className="font-bold text-white">{totalSourceMacro}g</span> of target {activeMacro}
                  </span>
                </div>
              </div>

              <div className="w-28 h-28 md:w-40 md:h-40 flex-shrink-0 drop-shadow-2xl translate-y-1">
                <img src={verdictImage} alt="" className="w-full h-full object-contain drop-shadow-md" />
              </div>
            </div>
          </Card>
        </main>
      </div>
    </div>
  )
}
