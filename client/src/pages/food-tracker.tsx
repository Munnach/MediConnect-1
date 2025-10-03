import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  Plus, 
  Sun, 
  CloudSun, 
  Moon, 
  Edit, 
  Droplets,
  AlertTriangle,
  Lightbulb
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import FoodLogModal from "@/components/food-log-modal";

export default function FoodTracker() {
  const [showFoodLogModal, setShowFoodLogModal] = useState(false);
  const [selectedMealType, setSelectedMealType] = useState<string>("");

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric', 
    month: 'long',
    day: 'numeric'
  });

  // Mock today's meals - in real app this would come from API
  const todayMeals = [
    {
      id: "1",
      mealType: "breakfast",
      time: "8:30 AM",
      foods: [
        { name: "Oatmeal with berries", calories: 250 },
        { name: "Greek yogurt", calories: 150 },
        { name: "Orange juice", calories: 110 }
      ],
      totalCalories: 510,
      compatibility: "safe"
    },
    {
      id: "2",
      mealType: "lunch", 
      time: "12:45 PM",
      foods: [
        { name: "Grilled chicken salad", calories: 380 },
        { name: "Whole wheat bread", calories: 140 },
        { name: "Apple", calories: 95 }
      ],
      totalCalories: 615,
      compatibility: "warning",
      warning: "Take Metformin with this meal for better absorption"
    }
  ];

  const dailySummary = {
    calories: { current: 1125, target: 2000 },
    water: { current: 5, target: 8 },
    meals: { current: 2, target: 3 }
  };

  const openFoodLogModal = (mealType: string) => {
    setSelectedMealType(mealType);
    setShowFoodLogModal(true);
  };

  const getMealIcon = (mealType: string) => {
    switch (mealType) {
      case "breakfast":
        return <Sun className="w-6 h-6 text-warning" />;
      case "lunch":
        return <CloudSun className="w-6 h-6 text-primary" />;
      case "dinner":
        return <Moon className="w-6 h-6 text-muted-foreground" />;
      default:
        return <Sun className="w-6 h-6 text-warning" />;
    }
  };

  const getMealTitle = (mealType: string) => {
    return mealType.charAt(0).toUpperCase() + mealType.slice(1);
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="food-tracker-title">
              Food Intake Tracker
            </h1>
            <p className="text-muted-foreground" data-testid="food-tracker-description">
              Track your meals and monitor food-medication compatibility
            </p>
          </div>
          <Button 
            className="btn-primary mt-4 md:mt-0"
            onClick={() => openFoodLogModal("")}
            data-testid="log-meal-button"
          >
            <Plus className="w-4 h-4 mr-2" />
            Log Meal
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Today's Meals */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle data-testid="todays-meals-title">Today's Meals</CardTitle>
                  <span className="text-sm text-muted-foreground" data-testid="current-date">
                    {currentDate}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Breakfast */}
                {todayMeals.find(meal => meal.mealType === "breakfast") && (
                  <div className="p-4 rounded-lg border border-border" data-testid="breakfast-meal">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                          {getMealIcon("breakfast")}
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">Breakfast</h4>
                          <p className="text-sm text-muted-foreground" data-testid="breakfast-time">
                            {todayMeals.find(meal => meal.mealType === "breakfast")?.time}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" data-testid="edit-breakfast">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="space-y-2 mb-3">
                      {todayMeals.find(meal => meal.mealType === "breakfast")?.foods.map((food, index) => (
                        <div key={index} className="flex items-center justify-between text-sm" data-testid={`breakfast-food-${index}`}>
                          <span className="text-muted-foreground">• {food.name}</span>
                          <span className="text-xs text-muted-foreground">{food.calories} cal</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-border">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground" data-testid="breakfast-total">
                          Total: {todayMeals.find(meal => meal.mealType === "breakfast")?.totalCalories} calories
                        </span>
                        <Badge className="badge-success" data-testid="breakfast-compatibility">
                          Safe with meds
                        </Badge>
                      </div>
                    </div>
                  </div>
                )}

                {/* Lunch */}
                {todayMeals.find(meal => meal.mealType === "lunch") && (
                  <div className="p-4 rounded-lg border border-border" data-testid="lunch-meal">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          {getMealIcon("lunch")}
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">Lunch</h4>
                          <p className="text-sm text-muted-foreground" data-testid="lunch-time">
                            {todayMeals.find(meal => meal.mealType === "lunch")?.time}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" data-testid="edit-lunch">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="space-y-2 mb-3">
                      {todayMeals.find(meal => meal.mealType === "lunch")?.foods.map((food, index) => (
                        <div key={index} className="flex items-center justify-between text-sm" data-testid={`lunch-food-${index}`}>
                          <span className="text-muted-foreground">• {food.name}</span>
                          <span className="text-xs text-muted-foreground">{food.calories} cal</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-border">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground" data-testid="lunch-total">
                          Total: {todayMeals.find(meal => meal.mealType === "lunch")?.totalCalories} calories
                        </span>
                        <Badge className="badge-warning" data-testid="lunch-compatibility">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          Check timing
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2" data-testid="lunch-warning">
                        {todayMeals.find(meal => meal.mealType === "lunch")?.warning}
                      </p>
                    </div>
                  </div>
                )}

                {/* Planned Dinner */}
                <div className="p-4 rounded-lg border border-dashed border-border bg-muted/30" data-testid="dinner-placeholder">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                      {getMealIcon("dinner")}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Dinner</h4>
                      <p className="text-sm text-muted-foreground">Not logged yet</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => openFoodLogModal("dinner")}
                    data-testid="log-dinner-button"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Log Dinner
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Daily Summary */}
            <Card>
              <CardHeader>
                <CardTitle data-testid="daily-summary-title">Daily Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Calories</span>
                    <span className="text-sm font-semibold text-foreground" data-testid="calories-summary">
                      {dailySummary.calories.current}/{dailySummary.calories.target}
                    </span>
                  </div>
                  <Progress 
                    value={(dailySummary.calories.current / dailySummary.calories.target) * 100} 
                    className="w-full"
                    data-testid="calories-progress"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground flex items-center">
                      <Droplets className="w-3 h-3 mr-1" />
                      Water Intake
                    </span>
                    <span className="text-sm font-semibold text-foreground" data-testid="water-summary">
                      {dailySummary.water.current}/{dailySummary.water.target} glasses
                    </span>
                  </div>
                  <Progress 
                    value={(dailySummary.water.current / dailySummary.water.target) * 100}
                    className="w-full" 
                    data-testid="water-progress"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Meals Logged</span>
                    <span className="text-sm font-semibold text-foreground" data-testid="meals-summary">
                      {dailySummary.meals.current}/{dailySummary.meals.target}
                    </span>
                  </div>
                  <Progress 
                    value={(dailySummary.meals.current / dailySummary.meals.target) * 100}
                    className="w-full"
                    data-testid="meals-progress"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Compatibility Warnings */}
            <Card className="border-warning">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-warning" data-testid="compatibility-warnings-title">
                  <AlertTriangle className="w-5 h-5" />
                  <span>Food-Med Alerts</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <p className="font-semibold text-foreground mb-1" data-testid="grapefruit-warning-title">
                    Grapefruit Warning
                  </p>
                  <p className="text-muted-foreground text-xs" data-testid="grapefruit-warning-description">
                    Avoid grapefruit with Atorvastatin. Can increase side effects.
                  </p>
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-foreground mb-1" data-testid="dairy-warning-title">
                    Dairy Timing
                  </p>
                  <p className="text-muted-foreground text-xs" data-testid="dairy-warning-description">
                    Take calcium supplements 2 hours apart from medications.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="bg-secondary/10">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-secondary" />
                  <h3 className="font-bold text-secondary" data-testid="recommendation-title">
                    Recommendation
                  </h3>
                </div>
                <p className="text-sm text-foreground" data-testid="recommendation-text">
                  Your Metformin works best with meals containing complex carbs. Consider adding quinoa or sweet potato to dinner.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Food Log Modal */}
      <FoodLogModal
        isOpen={showFoodLogModal}
        onClose={() => setShowFoodLogModal(false)}
        mealType={selectedMealType}
      />
    </div>
  );
}
