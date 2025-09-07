import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Sun, Moon, Check, AlertCircle, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import ChatBot from "@/components/ChatBot";

interface RoutineStep {
  id: string;
  name: string;
  description: string;
  whyItHelps: string;
  completed: boolean;
}

interface Routine {
  morning: RoutineStep[];
  night: RoutineStep[];
}

const Dashboard = () => {
  const [routine, setRoutine] = useState<Routine | null>(null);
  const [activeTab, setActiveTab] = useState<'morning' | 'night'>('morning');

  useEffect(() => {
    // In a real app, this would fetch based on quiz results
    const quizResults = localStorage.getItem('quizResults');
    
    // Generate routine based on quiz (simplified logic)
    const mockRoutine: Routine = {
      morning: [
        {
          id: '1',
          name: 'Gentle Cleanser',
          description: 'Clean your face with a mild, pH-balanced cleanser',
          whyItHelps: 'Removes overnight buildup without stripping natural oils',
          completed: false
        },
        {
          id: '2',
          name: 'Vitamin C Serum',
          description: 'Apply 2-3 drops of vitamin C serum to face and neck',
          whyItHelps: 'Brightens skin and provides antioxidant protection',
          completed: false
        },
        {
          id: '3',
          name: 'Moisturizer',
          description: 'Apply a lightweight, hydrating moisturizer',
          whyItHelps: 'Maintains skin barrier and prevents water loss',
          completed: false
        },
        {
          id: '4',
          name: 'Sunscreen SPF 30+',
          description: 'Apply broad-spectrum sunscreen as final step',
          whyItHelps: 'Protects against UV damage and premature aging',
          completed: false
        }
      ],
      night: [
        {
          id: '5',
          name: 'Double Cleanse',
          description: 'Use oil cleanser followed by water-based cleanser',
          whyItHelps: 'Thoroughly removes makeup, sunscreen, and daily buildup',
          completed: false
        },
        {
          id: '6',
          name: 'Exfoliating Toner',
          description: 'Apply BHA toner with cotton pad (2-3x per week)',
          whyItHelps: 'Unclogs pores and improves skin texture',
          completed: false
        },
        {
          id: '7',
          name: 'Retinol Serum',
          description: 'Apply pea-sized amount of retinol (start 1x per week)',
          whyItHelps: 'Stimulates cell turnover and reduces fine lines',
          completed: false
        },
        {
          id: '8',
          name: 'Night Moisturizer',
          description: 'Apply richer moisturizer for overnight repair',
          whyItHelps: 'Supports skin repair and regeneration during sleep',
          completed: false
        }
      ]
    };

    setRoutine(mockRoutine);
  }, []);

  const toggleStepCompletion = (stepId: string, timeOfDay: 'morning' | 'night') => {
    if (!routine) return;

    setRoutine(prev => {
      if (!prev) return prev;
      
      return {
        ...prev,
        [timeOfDay]: prev[timeOfDay].map(step =>
          step.id === stepId ? { ...step, completed: !step.completed } : step
        )
      };
    });
  };

  const getCompletionStats = () => {
    if (!routine) return { completed: 0, total: 0, percentage: 0 };
    
    const currentSteps = routine[activeTab];
    const completed = currentSteps.filter(step => step.completed).length;
    const total = currentSteps.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return { completed, total, percentage };
  };

  const stats = getCompletionStats();

  if (!routine) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <AlertCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-foreground mb-4">
                No Routine Found
              </h1>
              <p className="text-muted-foreground mb-6">
                Take our skin quiz to get your personalized routine recommendations.
              </p>
              <Button asChild className="bg-gradient-primary">
                <Link to="/quiz">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Take Skin Quiz
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Your Skincare Dashboard
            </h1>
            <p className="text-muted-foreground">
              Follow your personalized routine and track your progress
            </p>
          </div>

          {/* Progress Card */}
          <Card className="p-6 mb-8 bg-gradient-secondary/10">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Today's Progress
                </h3>
                <p className="text-muted-foreground">
                  {stats.completed} of {stats.total} steps completed
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary">
                  {stats.percentage}%
                </div>
                <div className="text-sm text-muted-foreground">Complete</div>
              </div>
            </div>
            <div className="w-full bg-muted rounded-full h-2 mt-4">
              <div
                className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                style={{ width: `${stats.percentage}%` }}
              />
            </div>
          </Card>

          {/* Routine Tabs */}
          <div className="mb-6">
            <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
              <Button
                variant={activeTab === 'morning' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab('morning')}
                className="flex items-center gap-2"
              >
                <Sun className="h-4 w-4" />
                Morning Routine
              </Button>
              <Button
                variant={activeTab === 'night' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab('night')}
                className="flex items-center gap-2"
              >
                <Moon className="h-4 w-4" />
                Night Routine
              </Button>
            </div>
          </div>

          {/* Routine Steps */}
          <div className="space-y-4">
            {routine[activeTab].map((step, index) => (
              <Card key={step.id} className="p-6 hover:shadow-soft transition-smooth">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <Button
                      variant={step.completed ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => toggleStepCompletion(step.id, activeTab)}
                      className={`h-8 w-8 rounded-full p-0 ${
                        step.completed 
                          ? 'bg-gradient-primary' 
                          : 'hover:bg-secondary'
                      }`}
                    >
                      {step.completed ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <span className="text-sm font-semibold">{index + 1}</span>
                      )}
                    </Button>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className={`text-lg font-semibold ${
                        step.completed ? 'text-muted-foreground line-through' : 'text-foreground'
                      }`}>
                        {step.name}
                      </h3>
                      {step.completed && (
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          Completed
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-muted-foreground mb-3">
                      {step.description}
                    </p>
                    
                    <div className="bg-muted/50 rounded-lg p-3">
                      <p className="text-sm text-foreground">
                        <span className="font-medium">Why this helps:</span> {step.whyItHelps}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" asChild>
              <Link to="/progress">View Progress History</Link>
            </Button>
            <Button asChild className="bg-gradient-primary">
              <Link to="/products">Shop Recommended Products</Link>
            </Button>
          </div>
        </div>
      </div>

      <ChatBot />
    </div>
  );
};

export default Dashboard;