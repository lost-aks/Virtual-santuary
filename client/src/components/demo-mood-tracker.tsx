import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Calendar, TrendingUp, Smile, Zap, AlertTriangle } from "lucide-react";

interface MoodEntry {
  id: number;
  mood: number;
  energy: number;
  stress: number;
  notes?: string;
  date: string;
}

export default function DemoMoodTracker() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [mood, setMood] = useState([7]);
  const [energy, setEnergy] = useState([6]);
  const [stress, setStress] = useState([4]);
  const [notes, setNotes] = useState("");

  // Fetch mood entries
  const { data: moodEntries, isLoading } = useQuery({
    queryKey: ["/api/demo/mood"],
    retry: false,
  });

  // Create mood entry mutation
  const createMoodEntry = useMutation({
    mutationFn: async (data: { mood: number; energy: number; stress: number; notes?: string }) => {
      return apiRequest("/api/demo/mood", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      toast({
        title: "Mood Entry Saved",
        description: "Your mood has been tracked successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/demo/mood"] });
      queryClient.invalidateQueries({ queryKey: ["/api/demo/stats"] });
      // Reset form
      setMood([7]);
      setEnergy([6]);
      setStress([4]);
      setNotes("");
    },
    onError: (error) => {
      console.error("Error creating mood entry:", error);
      toast({
        title: "Error",
        description: "Failed to save mood entry. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    createMoodEntry.mutate({
      mood: mood[0],
      energy: energy[0],
      stress: stress[0],
      notes: notes.trim() || undefined,
    });
  };

  // Prepare chart data
  const chartData = moodEntries?.slice(-7).map((entry: MoodEntry) => ({
    date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    mood: entry.mood,
    energy: entry.energy,
    stress: entry.stress,
  })) || [];

  // Calculate average mood for the week
  const weeklyMoodData = moodEntries?.slice(-7).reduce(
    (acc: any, entry: MoodEntry) => {
      acc.totalMood += entry.mood;
      acc.totalEnergy += entry.energy;
      acc.totalStress += entry.stress;
      acc.count += 1;
      return acc;
    },
    { totalMood: 0, totalEnergy: 0, totalStress: 0, count: 0 }
  );

  const avgMood = weeklyMoodData?.count > 0 
    ? Math.round(weeklyMoodData.totalMood / weeklyMoodData.count)
    : 0;

  const avgEnergy = weeklyMoodData?.count > 0 
    ? Math.round(weeklyMoodData.totalEnergy / weeklyMoodData.count)
    : 0;

  const avgStress = weeklyMoodData?.count > 0 
    ? Math.round(weeklyMoodData.totalStress / weeklyMoodData.count)
    : 0;

  return (
    <div className="space-y-6">
      {/* Quick Mood Entry */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            How are you feeling today?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label className="text-base font-medium mb-3 block">
                Mood ({mood[0]}/10)
              </Label>
              <Slider
                value={mood}
                onValueChange={setMood}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>Very Low</span>
                <span>Perfect</span>
              </div>
            </div>

            <div>
              <Label className="text-base font-medium mb-3 block">
                Energy Level ({energy[0]}/10)
              </Label>
              <Slider
                value={energy}
                onValueChange={setEnergy}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>Exhausted</span>
                <span>Energized</span>
              </div>
            </div>

            <div>
              <Label className="text-base font-medium mb-3 block">
                Stress Level ({stress[0]}/10)
              </Label>
              <Slider
                value={stress}
                onValueChange={setStress}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>Very Calm</span>
                <span>Very Stressed</span>
              </div>
            </div>

            <div>
              <Label className="text-base font-medium mb-3 block">
                Additional Notes (Optional)
              </Label>
              <Textarea
                placeholder="What's on your mind? Any specific thoughts or events affecting your mood today?"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[100px]"
              />
            </div>
          </div>

          <Button 
            onClick={handleSubmit}
            disabled={createMoodEntry.isPending}
            className="w-full bg-gradient-to-r from-teal-500 to-sage-500 text-white hover:shadow-lg"
          >
            {createMoodEntry.isPending ? "Saving..." : "Save Mood Entry"}
          </Button>
        </CardContent>
      </Card>

      {/* Weekly Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Smile className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Average Mood</p>
                <p className="text-2xl font-bold text-gray-800">{avgMood}/10</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Average Energy</p>
                <p className="text-2xl font-bold text-gray-800">{avgEnergy}/10</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Average Stress</p>
                <p className="text-2xl font-bold text-gray-800">{avgStress}/10</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mood Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            7-Day Mood Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-teal-500"></div>
            </div>
          ) : chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[1, 10]} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="mood" 
                  stroke="#0d9488" 
                  strokeWidth={3}
                  name="Mood"
                />
                <Line 
                  type="monotone" 
                  dataKey="energy" 
                  stroke="#059669" 
                  strokeWidth={2}
                  name="Energy"
                />
                <Line 
                  type="monotone" 
                  dataKey="stress" 
                  stroke="#dc2626" 
                  strokeWidth={2}
                  name="Stress"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">Start tracking your mood to see trends here</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Entries */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Entries</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-teal-500"></div>
            </div>
          ) : moodEntries?.length > 0 ? (
            <div className="space-y-4">
              {moodEntries.slice(0, 5).map((entry: MoodEntry) => (
                <div key={entry.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium">
                      {new Date(entry.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                    <div className="flex gap-2 text-sm">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        Mood: {entry.mood}
                      </span>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                        Energy: {entry.energy}
                      </span>
                      <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded">
                        Stress: {entry.stress}
                      </span>
                    </div>
                  </div>
                  {entry.notes && (
                    <p className="text-gray-700 text-sm">{entry.notes}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              No mood entries yet. Create your first entry above!
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}