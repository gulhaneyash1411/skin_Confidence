import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronLeft, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "@/hooks/use-toast";

interface QuizData {
  skinType: string;
  concerns: string[];
  budget: string;
  goals: string;
  currentProducts: string;
}

const Quiz = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [quizData, setQuizData] = useState<QuizData>({
    skinType: "",
    concerns: [],
    budget: "",
    goals: "",
    currentProducts: ""
  });

  const questions = [
    {
      id: "skinType",
      title: "What's your skin type?",
      type: "radio",
      options: [
        { value: "oily", label: "Oily - Shiny, prone to breakouts" },
        { value: "dry", label: "Dry - Tight, flaky, or rough" },
        { value: "combination", label: "Combination - Oily T-zone, dry cheeks" },
        { value: "sensitive", label: "Sensitive - Easily irritated or reactive" },
        { value: "normal", label: "Normal - Balanced, not too oily or dry" }
      ]
    },
    {
      id: "concerns",
      title: "What are your main skin concerns?",
      subtitle: "Select all that apply",
      type: "checkbox",
      options: [
        { value: "acne", label: "Acne & Breakouts" },
        { value: "aging", label: "Fine Lines & Aging" },
        { value: "pigmentation", label: "Dark Spots & Pigmentation" },
        { value: "dullness", label: "Dullness & Uneven Texture" },
        { value: "pores", label: "Large Pores" },
        { value: "redness", label: "Redness & Irritation" }
      ]
    },
    {
      id: "budget",
      title: "What's your monthly skincare budget?",
      type: "radio",
      options: [
        { value: "under-50", label: "Under $50" },
        { value: "50-100", label: "$50 - $100" },
        { value: "100-200", label: "$100 - $200" },
        { value: "over-200", label: "Over $200" }
      ]
    },
    {
      id: "goals",
      title: "What's your main skincare goal?",
      type: "radio",
      options: [
        { value: "maintenance", label: "Maintain healthy skin" },
        { value: "improvement", label: "Address specific concerns" },
        { value: "prevention", label: "Prevent future issues" },
        { value: "simplify", label: "Simplify my routine" }
      ]
    },
    {
      id: "currentProducts",
      title: "How would you describe your current routine?",
      type: "radio",
      options: [
        { value: "none", label: "I don't have a routine" },
        { value: "basic", label: "Basic (cleanser + moisturizer)" },
        { value: "moderate", label: "Moderate (3-5 products)" },
        { value: "extensive", label: "Extensive (6+ products)" }
      ]
    }
  ];

  const currentQuestion = questions[currentStep];

  const handleInputChange = (field: string, value: string | string[]) => {
    setQuizData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleConcernChange = (concern: string, checked: boolean) => {
    setQuizData(prev => ({
      ...prev,
      concerns: checked
        ? [...prev.concerns, concern]
        : prev.concerns.filter(c => c !== concern)
    }));
  };

  const canProceed = () => {
    const field = currentQuestion.id as keyof QuizData;
    if (field === 'concerns') {
      return quizData.concerns.length > 0;
    }
    return quizData[field] !== "";
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Complete quiz
      toast({
        title: "Quiz Complete! 🎉",
        description: "Generating your personalized routine..."
      });
      
      // Store quiz results (in real app, would save to backend/context)
      localStorage.setItem('quizResults', JSON.stringify(quizData));
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Question {currentStep + 1} of {questions.length}</span>
              <span>{Math.round(((currentStep + 1) / questions.length) * 100)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <Card className="p-8 shadow-card">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {currentQuestion.title}
              </h1>
              {currentQuestion.subtitle && (
                <p className="text-muted-foreground">{currentQuestion.subtitle}</p>
              )}
            </div>

            <div className="space-y-4 mb-8">
              {currentQuestion.type === 'radio' && (
                <RadioGroup
                  value={quizData[currentQuestion.id as keyof QuizData] as string}
                  onValueChange={(value) => handleInputChange(currentQuestion.id, value)}
                  className="space-y-3"
                >
                  {currentQuestion.options.map((option) => (
                    <div key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-muted/50 transition-smooth">
                      <RadioGroupItem value={option.value} id={option.value} />
                      <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {currentQuestion.type === 'checkbox' && (
                <div className="space-y-3">
                  {currentQuestion.options.map((option) => (
                    <div key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-muted/50 transition-smooth">
                      <Checkbox
                        id={option.value}
                        checked={quizData.concerns.includes(option.value)}
                        onCheckedChange={(checked) => handleConcernChange(option.value, checked as boolean)}
                      />
                      <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="hover:bg-secondary transition-smooth"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>

              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="bg-gradient-primary hover:scale-105 transition-smooth"
              >
                {currentStep === questions.length - 1 ? (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Complete Quiz
                  </>
                ) : (
                  <>
                    Next
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Quiz;