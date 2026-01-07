import { useState } from "react";
import { 
  Plus, 
  Dumbbell, 
  Book, 
  Plane, 
  Heart, 
  Briefcase, 
  DollarSign, 
  Users, 
  GraduationCap,
  Coffee,
  Music,
  Camera,
  Palette
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Card } from "./ui/card";

type AddResolutionFormProps = {
  onAdd: (resolution: {
    title: string;
    type: "countable" | "simple";
    goal?: number;
    icon: string;
  }) => void;
};

const ICONS = [
  { name: "Dumbbell", component: Dumbbell },
  { name: "Book", component: Book },
  { name: "Plane", component: Plane },
  { name: "Heart", component: Heart },
  { name: "Briefcase", component: Briefcase },
  { name: "DollarSign", component: DollarSign },
  { name: "Users", component: Users },
  { name: "GraduationCap", component: GraduationCap },
  { name: "Coffee", component: Coffee },
  { name: "Music", component: Music },
  { name: "Camera", component: Camera },
  { name: "Palette", component: Palette },
];

export function AddResolutionForm({ onAdd }: AddResolutionFormProps) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"countable" | "simple">("simple");
  const [goal, setGoal] = useState("");
  const [selectedIcon, setSelectedIcon] = useState("Dumbbell");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title,
      type,
      goal: type === "countable" ? parseInt(goal) || 1 : undefined,
      icon: selectedIcon,
    });

    setTitle("");
    setGoal("");
    setType("simple");
    setSelectedIcon("Dumbbell");
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 border-2">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="title">Nova Resolução</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Ler mais livros, Fazer exercícios..."
            className="mt-1.5"
          />
        </div>

        <div>
          <Label>Escolha um Ícone</Label>
          <div className="grid grid-cols-6 gap-2 mt-2">
            {ICONS.map(({ name, component: Icon }) => (
              <button
                key={name}
                type="button"
                onClick={() => setSelectedIcon(name)}
                className={`p-3 rounded-lg border-2 transition-all hover:scale-105 ${
                  selectedIcon === name
                    ? "border-purple-500 bg-purple-100 dark:bg-purple-900/30"
                    : "border-gray-200 dark:border-gray-700 hover:border-purple-300"
                }`}
              >
                <Icon className="h-5 w-5 mx-auto" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <Label>Tipo de Resolução</Label>
          <RadioGroup
            value={type}
            onValueChange={(value) => setType(value as "countable" | "simple")}
            className="mt-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="simple" id="simple" />
              <Label htmlFor="simple" className="font-normal cursor-pointer">
                Simples (Checkbox)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="countable" id="countable" />
              <Label htmlFor="countable" className="font-normal cursor-pointer">
                Contável (Com progresso)
              </Label>
            </div>
          </RadioGroup>
        </div>

        {type === "countable" && (
          <div>
            <Label htmlFor="goal">Meta</Label>
            <Input
              id="goal"
              type="number"
              min="1"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Ex: 12 livros, 100 dias..."
              className="mt-1.5"
            />
          </div>
        )}

        <Button type="submit" className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Resolução
        </Button>
      </form>
    </Card>
  );
}