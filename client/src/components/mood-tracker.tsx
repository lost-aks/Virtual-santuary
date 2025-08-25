import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { 
  TrendingUp, 
  Calendar, 
  Plus,
  Smile,
  Meh,
  Frown,
  Zap,
  Activity
} from "lucide-react";

interface MoodEntry {
  id: number;
  mood: number;
  energy: number;
  stress: number;
  notes?: string;
  date: string;
}

export default function MoodTracker() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [mood, setMood] = useState([5]);
  const [energy, setEnergy] = useState([5]);
  const [stress, setStress] = useState([5]);
  const [notes, setNotes] = useState("");
  const [selectedDays, setSelectedDays] = useState(7);

  // Fetch mood entries
  const { data: moodEntries, isLoading } = useQuery({
    queryKey: ["/api/mood", { days: selectedDays }],
    retry: false,
  });

  // Create mood entry mutation
  const createMoodMutation = useMutation({
    mutationFn: async (moodData: {
      mood: number;
      energy: number;
      stress: number;
      notes?: string;
    }) => {
      return await apiRequest("POST", "/api/mood", moodData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/mood"] });
      setShowForm(false);
      setMood([5]);
      setEnergy([5]);
      setStress([5]);
      setNotes("");
      toast({
        title: "Mood Logged!",
        description: "Your mood entry has been saved successfully.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to save mood entry. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    createMoodMutation.mutate({
      mood: mood[0],
      energy: energy[0],
      stress: stress[0],
      notes: notes.trim() || undefined,
    });
  };

  const getMoodIcon = (moodValue: number) => {
    if (moodValue >= 7) return <Smile className="w-4 h-4 text-green-500" />;
    if (moodValue >= 4) return <Meh className="w-4 h-4 text-yellow-500" />;
    return <Frown className="w-4 h-4 text-red-500" />;
  };

  const getMoodColor = (moodValue: number) => {
    if (moodValue >= 7) return "bg-green-500";
    if (moodValue >= 4) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getEnergyColor = (energyValue: number) => {
    if (energyValue >= 7) return "bg-orange-500";
    if (energyValue >= 4) return "bg-yellow-500";
    return "bg-blue-500";
  };

  const getStressColor = (stressValue: number) => {
    if (stressValue >= 7) return "bg-red-500";
    if (stressValue >= 4) return "bg-yellow-500";
    return "bg-green-500";
  };

  // Calculate averages
  const averages = moodEntries?.reduce(
    (acc: any, entry: MoodEntry) => {
      acc.mood += entry.mood;
      acc.energy += entry.energy;
      acc.stress += entry.stress;
      acc.count++;
      return acc;
    },
    { mood: 0, energy: 0, stress: 0, count: 0 }
  );

  const avgMood = averages?.count > 0 ? Math.round(averages.mood / averages.count) : 0;
  const avgEnergy = averages?.count > 0 ? Math.round(averages.energy / averages.count) : 0;
  const avgStress = averages?.count > 0 ? Math.round(averages.stress / averages.count) : 0;

  // Prepare chart data for last 7 days
  const chartData = Array.from({ length: selectedDays }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (selectedDays - 1 - i));
    const dateString = date.toDateString();
    
    const dayEntries = moodEntries?.filter((entry: MoodEntry) => 
      new Date(entry.date).toDateString() === dateString
    ) || [];
    
    const avgMoodForDay = dayEntries.length > 0 
      ? dayEntries.reduce((sum: number, entry: MoodEntry) => sum + entry.mood, 0) / dayEntries.length
      : 0;

    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      date: dateString,
      mood: avgMoodForDay,
      hasData: dayEntries.length > 0
    };
  });

  const maxMood = Math.max(...chartData.map(d => d.mood), 1);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-teal-600" />
            Mood Tracking
          </CardTitle>
          <div className="flex items-center space-x-2">
            <select 
              value={selectedDays} 
              onChange={(e) => setSelectedDays(Number(e.target.value))}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1"
            >
              <option value={7}>Last 7 days</option>
              <option value={14}>Last 14 days</option>
              <option value={30}>Last 30 days</option>
            </select>
            <Button 
              size="sm" 
              onClick={() => setShowForm(!showForm)}
              className="bg-gradient-to-r from-teal-500 to-sage-500 text-white"
            >
              <Plus className="w-4 h-4 mr-1" />
              Log Mood
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {showForm && (
          <div className="mb-6 p-4 bg-gradient-to-r from-teal-50 to-sage-50 rounded-xl border border-teal-200">
            <h3 className="font-medium text-gray-800 mb-4">How are you feeling today?</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-gray-600 flex items-center">
                    <Smile className="w-4 h-4 mr-1" />
                    Mood
                  </label>
                  <Badge variant="secondary">{mood[0]}/10</Badge>
                </div>
                <Slider
                  value={mood}
                  onValueChange={setMood}
                  max={10}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Low</span>
                  <span>High</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-gray-600 flex items-center">
                    <Zap className="w-4 h-4 mr-1" />
                    Energy
                  </label>
                  <Badge variant="secondary">{energy[0]}/10</Badge>
                </div>
                <Slider
                  value={energy}
                  onValueChange={setEnergy}
                  max={10}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Drained</span>
                  <span>Energized</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-gray-600 flex items-center">
                    <Activity className="w-4 h-4 mr-1" />
                    Stress
                  </label>
                  <Badge variant="secondary">{stress[0]}/10</Badge>
                </div>
                <Slider
                  value={stress}
                  onValueChange={setStress}
                  max={10}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Calm</span>
                  <span>Stressed</span>
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-600 block mb-2">Notes (optional)</label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="How are you feeling? What's on your mind?"
                  className="min-h-[80px]"
                />
              </div>

              <div className="flex space-x-2">
                <Button 
                  onClick={handleSubmit}
                  disabled={createMoodMutation.isPending}
                  className="bg-gradient-to-r from-teal-500 to-sage-500 text-white"
                >
                  {createMoodMutation.isPending ? "Saving..." : "Save Entry"}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500 mx-auto"></div>
          </div>
        ) : (
          <>
            {/* Chart */}
            <div className="mb-6">
              <div className="flex items-end justify-between space-x-1 h-32 bg-gradient-to-r from-teal-50 to-sage-50 rounded-xl p-4">
                {chartData.map((day, index) => (
                  <div key={index} className="flex flex-col items-center flex-1">
                    <div 
                      className={`w-full rounded-t-lg mb-2 transition-all duration-500 mood-bar ${
                        day.hasData ? getMoodColor(day.mood) : 'bg-gray-200'
                      }`}
                      style={{ 
                        height: `${day.hasData ? Math.max((day.mood / 10) * 100, 10) : 5}%`
                      }}
                      title={day.hasData ? `Mood: ${day.mood.toFixed(1)}/10` : 'No data'}
                    ></div>
                    <span className="text-xs text-gray-600">{day.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-center mb-1">
                  {getMoodIcon(avgMood)}
                </div>
                <div className="text-lg font-semibold text-gray-800">{avgMood}/10</div>
                <div className="text-xs text-gray-600">Avg Mood</div>
              </div>
              
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-center mb-1">
                  <Zap className="w-4 h-4 text-orange-500" />
                </div>
                <div className="text-lg font-semibold text-gray-800">{avgEnergy}/10</div>
                <div className="text-xs text-gray-600">Avg Energy</div>
              </div>
              
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-center mb-1">
                  <Activity className="w-4 h-4 text-red-500" />
                </div>
                <div className="text-lg font-semibold text-gray-800">{avgStress}/10</div>
                <div className="text-xs text-gray-600">Avg Stress</div>
              </div>
            </div>

            {/* Recent Entries */}
            {moodEntries && moodEntries.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-800 mb-3 flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Recent Entries
                </h4>
                <div className="space-y-2 max-h-40 overflow-y-auto chat-scrollbar">
                  {moodEntries.slice(0, 5).map((entry: MoodEntry) => (
                    <div key={entry.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        {getMoodIcon(entry.mood)}
                        <div>
                          <div className="text-sm font-medium text-gray-800">
                            {new Date(entry.date).toLocaleDateString()}
                          </div>
                          {entry.notes && (
                            <div className="text-xs text-gray-500 truncate max-w-40">
                              {entry.notes}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex space-x-1">
                        <Badge variant="secondary" className="text-xs">M: {entry.mood}</Badge>
                        <Badge variant="secondary" className="text-xs">E: {entry.energy}</Badge>
                        <Badge variant="secondary" className="text-xs">S: {entry.stress}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(!moodEntries || moodEntries.length === 0) && (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No mood entries yet</p>
                <p className="text-xs text-gray-400">Start tracking your mood to see insights</p>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
