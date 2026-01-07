import { 
  Trash2, 
  Plus, 
  Minus,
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
  Palette,
  LucideIcon
} from "lucide-react";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";

export type Resolution = {
  id: string;
  title: string;
  type: "countable" | "simple";
  completed: boolean;
  current?: number;
  goal?: number;
  icon: string;
};

type ResolutionCardProps = {
  resolution: Resolution;
  onToggleComplete: (id: string) => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onDelete: (id: string) => void;
};

const ICON_MAP: Record<string, LucideIcon> = {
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
  Palette,
};

export function ResolutionCard({
  resolution,
  onToggleComplete,
  onIncrement,
  onDecrement,
  onDelete,
}: ResolutionCardProps) {
  const isCompleted =
    resolution.type === "simple"
      ? resolution.completed
      : resolution.current === resolution.goal;

  const progress =
    resolution.type === "countable" && resolution.goal
      ? (resolution.current! / resolution.goal) * 100
      : 0;

  const IconComponent = ICON_MAP[resolution.icon] || Dumbbell;

  return (
    <Card className="p-4 hover:shadow-lg transition-shadow bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${
          isCompleted 
            ? "bg-green-100 dark:bg-green-900/30" 
            : "bg-purple-100 dark:bg-purple-900/30"
        }`}>
          <IconComponent className={`h-6 w-6 ${
            isCompleted 
              ? "text-green-600 dark:text-green-400" 
              : "text-purple-600 dark:text-purple-400"
          }`} />
        </div>

        {resolution.type === "simple" && (
          <Checkbox
            checked={resolution.completed}
            onCheckedChange={() => onToggleComplete(resolution.id)}
            className="mt-1"
          />
        )}
        
        <div className="flex-1 min-w-0">
          <h3
            className={`mb-2 ${
              isCompleted ? "line-through opacity-60" : ""
            }`}
          >
            {resolution.title}
          </h3>

          {resolution.type === "countable" && (
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onDecrement(resolution.id)}
                  disabled={resolution.current === 0}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-sm font-medium min-w-[80px] text-center">
                  {resolution.current} / {resolution.goal}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onIncrement(resolution.id)}
                  disabled={resolution.current === resolution.goal}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}
        </div>

        <Button
          size="sm"
          variant="ghost"
          onClick={() => onDelete(resolution.id)}
          className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}