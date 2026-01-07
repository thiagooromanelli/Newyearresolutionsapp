import { useState, useEffect } from "react";
import { Moon, Sun, Sparkles } from "lucide-react";
import { Button } from "./components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "./components/ui/tabs";
import { AddResolutionForm } from "./components/AddResolutionForm";
import { ResolutionCard, Resolution } from "./components/ResolutionCard";

type FilterType = "all" | "pending" | "completed";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [resolutions, setResolutions] = useState<Resolution[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  // Load resolutions from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("resolutions");
    if (saved) {
      try {
        setResolutions(JSON.parse(saved));
      } catch (error) {
        console.error("Erro ao carregar resoluções:", error);
        localStorage.removeItem("resolutions");
      }
    }
  }, []);

  // Save resolutions to localStorage (sempre salva, mesmo se vazio)
  useEffect(() => {
    localStorage.setItem("resolutions", JSON.stringify(resolutions));
  }, [resolutions]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const addResolution = (data: {
    title: string;
    type: "countable" | "simple";
    goal?: number;
    icon: string;
  }) => {
    const newResolution: Resolution = {
      id: Date.now().toString(),
      title: data.title,
      type: data.type,
      completed: false,
      current: data.type === "countable" ? 0 : undefined,
      goal: data.goal,
      icon: data.icon,
    };
    setResolutions([newResolution, ...resolutions]);
  };

  const toggleComplete = (id: string) => {
    setResolutions(
      resolutions.map((r) =>
        r.id === id ? { ...r, completed: !r.completed } : r
      )
    );
  };

  const increment = (id: string) => {
    setResolutions(
      resolutions.map((r) =>
        r.id === id && r.type === "countable" && r.current! < r.goal!
          ? { ...r, current: r.current! + 1 }
          : r
      )
    );
  };

  const decrement = (id: string) => {
    setResolutions(
      resolutions.map((r) =>
        r.id === id && r.type === "countable" && r.current! > 0
          ? { ...r, current: r.current! - 1 }
          : r
      )
    );
  };

  const deleteResolution = (id: string) => {
    setResolutions(resolutions.filter((r) => r.id !== id));
  };

  const filteredResolutions = resolutions.filter((r) => {
    if (filter === "all") return true;
    const isCompleted =
      r.type === "simple" ? r.completed : r.current === r.goal;
    if (filter === "completed") return isCompleted;
    if (filter === "pending") return !isCompleted;
    return true;
  });

  const stats = {
    total: resolutions.length,
    completed: resolutions.filter((r) =>
      r.type === "simple" ? r.completed : r.current === r.goal
    ).length,
    pending: resolutions.filter((r) =>
      r.type === "simple" ? !r.completed : r.current !== r.goal
    ).length,
  };

  return (
    <div className="min-h-screen relative overflow-hidden transition-colors">
      {/* Background Images */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 dark:opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1642759464832-5d8290d987fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2FscyUyMHN1Y2Nlc3MlMjBtb3RpdmF0aW9ufGVufDF8fHx8MTc2NzgxNTkyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/95 via-purple-50/95 to-pink-50/95 dark:from-gray-900/95 dark:via-purple-950/95 dark:to-blue-950/95" />
      </div>

      <div className="relative z-10 container max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            <h1 className="text-3xl md:text-4xl text-gray-900 dark:text-white">
              Resoluções 2026
            </h1>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {stats.total}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {stats.completed}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Concluídas
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
              {stats.pending}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Pendentes
            </div>
          </div>
        </div>

        {/* Add Resolution Form */}
        <div className="mb-8">
          <AddResolutionForm onAdd={addResolution} />
        </div>

        {/* Filter */}
        <div className="mb-6">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterType)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">Todas</TabsTrigger>
              <TabsTrigger value="pending">Pendentes</TabsTrigger>
              <TabsTrigger value="completed">Concluídas</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Resolutions List */}
        <div className="space-y-4">
          {filteredResolutions.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
              <p className="text-gray-500 dark:text-gray-400">
                {filter === "all"
                  ? "Nenhuma resolução ainda. Comece adicionando uma!"
                  : filter === "pending"
                  ? "Nenhuma resolução pendente!"
                  : "Nenhuma resolução concluída ainda."}
              </p>
            </div>
          ) : (
            filteredResolutions.map((resolution) => (
              <ResolutionCard
                key={resolution.id}
                resolution={resolution}
                onToggleComplete={toggleComplete}
                onIncrement={increment}
                onDecrement={decrement}
                onDelete={deleteResolution}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}