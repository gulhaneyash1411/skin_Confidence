import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon, TrendingUp, Smile, Meh, Frown } from "lucide-react";
import { format, isToday, isSameDay } from "date-fns";
import Navbar from "@/components/Navbar";
import ChatBot from "@/components/ChatBot";
import { toast } from "@/hooks/use-toast";

interface SkinCheckIn {
  date: Date;
  mood: 'happy' | 'neutral' | 'sad';
  notes: string;
  routineCompleted: boolean;
}

const Progress = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [checkIns, setCheckIns] = useState<SkinCheckIn[]>([]);
  const [todayMood, setTodayMood] = useState<'happy' | 'neutral' | 'sad' | null>(null);
  const [todayNotes, setTodayNotes] = useState("");
  const [showCheckInForm, setShowCheckInForm] = useState(false);

  useEffect(() => {
    // Load saved check-ins
    const saved = localStorage.getItem('skinCheckIns');
    if (saved) {
      const parsed = JSON.parse(saved).map((item: any) => ({
        ...item,
        date: new Date(item.date)
      }));
      setCheckIns(parsed);
    }

    // Check if today's check-in exists
    const today = new Date();
    const todayCheckIn = checkIns.find(checkIn => isSameDay(checkIn.date, today));
    if (todayCheckIn) {
      setTodayMood(todayCheckIn.mood);
      setTodayNotes(todayCheckIn.notes);
    }
  }, []);

  const saveCheckIn = () => {
    if (!todayMood) {
      toast({
        title: "Please select a mood",
        description: "How is your skin feeling today?",
        variant: "destructive"
      });
      return;
    }

    const today = new Date();
    const newCheckIn: SkinCheckIn = {
      date: today,
      mood: todayMood,
      notes: todayNotes,
      routineCompleted: true // In real app, this would come from routine data
    };

    const updatedCheckIns = [
      ...checkIns.filter(checkIn => !isSameDay(checkIn.date, today)),
      newCheckIn
    ];

    setCheckIns(updatedCheckIns);
    localStorage.setItem('skinCheckIns', JSON.stringify(updatedCheckIns));
    setShowCheckInForm(false);
    
    toast({
      title: "Check-in saved! ✨",
      description: "Your skin progress has been recorded."
    });
  };

  const getMoodIcon = (mood: 'happy' | 'neutral' | 'sad', size = 6) => {
    const className = `h-${size} w-${size}`;
    switch (mood) {
      case 'happy':
        return <Smile className={`${className} text-green-500`} />;
      case 'neutral':
        return <Meh className={`${className} text-yellow-500`} />;
      case 'sad':
        return <Frown className={`${className} text-red-500`} />;
    }
  };

  const getSelectedDateCheckIn = () => {
    return checkIns.find(checkIn => isSameDay(checkIn.date, selectedDate));
  };

  const getCompletionStats = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date;
    });

    const completedDays = last7Days.filter(date =>
      checkIns.some(checkIn => 
        isSameDay(checkIn.date, date) && checkIn.routineCompleted
      )
    ).length;

    return {
      completed: completedDays,
      total: 7,
      percentage: Math.round((completedDays / 7) * 100)
    };
  };

  const selectedCheckIn = getSelectedDateCheckIn();
  const stats = getCompletionStats();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Progress Tracker
            </h1>
            <p className="text-muted-foreground">
              Track your skincare journey and celebrate your progress
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Calendar Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stats Cards */}
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        Weekly Consistency
                      </h3>
                      <p className="text-muted-foreground">
                        {stats.completed} of {stats.total} days
                      </p>
                    </div>
                    <div className="text-3xl font-bold text-primary">
                      {stats.percentage}%
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 mt-4">
                    <div
                      className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${stats.percentage}%` }}
                    />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="h-6 w-6 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                      Total Check-ins
                    </h3>
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">
                    {checkIns.length}
                  </div>
                  <p className="text-muted-foreground">
                    Days tracked
                  </p>
                </Card>
              </div>

              {/* Calendar */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Skincare Calendar
                </h3>
                <div className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => date && setSelectedDate(date)}
                    className="pointer-events-auto"
                    modifiers={{
                      checkIn: checkIns.map(checkIn => checkIn.date),
                      today: new Date()
                    }}
                    modifiersStyles={{
                      checkIn: {
                        backgroundColor: 'hsl(var(--primary))',
                        color: 'hsl(var(--primary-foreground))',
                        borderRadius: '50%'
                      }
                    }}
                  />
                </div>
                <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span>Days with check-ins</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Today's Check-in */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {isToday(selectedDate) ? "Today's Check-in" : `Check-in for ${format(selectedDate, 'MMM d')}`}
                </h3>

                {selectedCheckIn ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      {getMoodIcon(selectedCheckIn.mood, 8)}
                      <span className="text-lg font-medium text-foreground capitalize">
                        {selectedCheckIn.mood} skin day
                      </span>
                    </div>
                    
                    {selectedCheckIn.notes && (
                      <div>
                        <p className="text-sm font-medium text-foreground mb-2">Notes:</p>
                        <p className="text-muted-foreground">{selectedCheckIn.notes}</p>
                      </div>
                    )}

                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      ✓ Routine Completed
                    </Badge>
                  </div>
                ) : isToday(selectedDate) ? (
                  <div className="space-y-4">
                    {!showCheckInForm ? (
                      <Button
                        onClick={() => setShowCheckInForm(true)}
                        className="w-full bg-gradient-primary"
                      >
                        Add Today's Check-in
                      </Button>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-medium text-foreground mb-3">
                            How is your skin feeling today?
                          </p>
                          <div className="flex gap-2">
                            {[
                              { mood: 'sad' as const, label: 'Needs work' },
                              { mood: 'neutral' as const, label: 'Okay' },
                              { mood: 'happy' as const, label: 'Great!' }
                            ].map(({ mood, label }) => (
                              <Button
                                key={mood}
                                variant={todayMood === mood ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setTodayMood(mood)}
                                className="flex flex-col gap-1 h-auto p-3"
                              >
                                {getMoodIcon(mood, 5)}
                                <span className="text-xs">{label}</span>
                              </Button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-sm font-medium text-foreground mb-2">
                            Notes (optional)
                          </p>
                          <Textarea
                            value={todayNotes}
                            onChange={(e) => setTodayNotes(e.target.value)}
                            placeholder="Any changes you noticed? New products tried?"
                            className="h-20"
                          />
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowCheckInForm(false)}
                            className="flex-1"
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={saveCheckIn}
                            size="sm"
                            className="flex-1 bg-gradient-primary"
                          >
                            Save
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">
                      No check-in for this date
                    </p>
                  </div>
                )}
              </Card>

              {/* Recent Check-ins */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Recent Check-ins
                </h3>
                <div className="space-y-3">
                  {checkIns
                    .slice(-5)
                    .reverse()
                    .map((checkIn, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                      >
                        <div className="flex items-center gap-3">
                          {getMoodIcon(checkIn.mood, 5)}
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {format(checkIn.date, 'MMM d')}
                            </p>
                            {checkIn.notes && (
                              <p className="text-xs text-muted-foreground truncate max-w-[120px]">
                                {checkIn.notes}
                              </p>
                            )}
                          </div>
                        </div>
                        {checkIn.routineCompleted && (
                          <Badge variant="secondary">
                            ✓
                          </Badge>
                        )}
                      </div>
                    ))}
                  
                  {checkIns.length === 0 && (
                    <div className="text-center py-4">
                      <p className="text-muted-foreground text-sm">
                        No check-ins yet. Start tracking today!
                      </p>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <ChatBot />
    </div>
  );
};

export default Progress;