import { useState } from "react";
import { Plus, X, Search, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FoodLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  mealType?: string;
  existingLog?: any; // In real app, this would be typed from schema
}

interface FoodItem {
  id: string;
  name: string;
  calories: number;
}

export default function FoodLogModal({ isOpen, onClose, mealType = "", existingLog }: FoodLogModalProps) {
  const [formData, setFormData] = useState({
    mealType: existingLog?.mealType || mealType || "",
    foods: existingLog?.foods || [{ id: "1", name: "", calories: 0 }],
    loggedAt: existingLog?.loggedAt || new Date().toISOString().slice(0, 16)
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Mock food database for search
  const foodDatabase = [
    { name: "Oatmeal with berries", calories: 250 },
    { name: "Greek yogurt", calories: 150 },
    { name: "Orange juice", calories: 110 },
    { name: "Grilled chicken salad", calories: 380 },
    { name: "Whole wheat bread", calories: 140 },
    { name: "Apple", calories: 95 },
    { name: "Banana", calories: 105 },
    { name: "Brown rice", calories: 220 },
    { name: "Salmon fillet", calories: 350 },
    { name: "Quinoa bowl", calories: 280 },
    { name: "Avocado toast", calories: 320 },
    { name: "Protein smoothie", calories: 200 }
  ];

  const searchResults = searchQuery
    ? foodDatabase.filter(food => 
        food.name.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const addFood = () => {
    setFormData({
      ...formData,
      foods: [...formData.foods, { id: Date.now().toString(), name: "", calories: 0 }]
    });
  };

  const removeFood = (id: string) => {
    setFormData({
      ...formData,
      foods: formData.foods.filter((food: FoodItem) => food.id !== id)
    });
  };

  const updateFood = (id: string, field: keyof FoodItem, value: string | number) => {
    setFormData({
      ...formData,
      foods: formData.foods.map((food: FoodItem) =>
        food.id === id ? { ...food, [field]: value } : food
      )
    });
  };

  const selectFoodFromSearch = (foodIndex: number, searchResult: { name: string; calories: number }) => {
    updateFood(formData.foods[foodIndex].id, "name", searchResult.name);
    updateFood(formData.foods[foodIndex].id, "calories", searchResult.calories);
    setSearchQuery("");
  };

  const totalCalories = formData.foods.reduce((sum: number, food: FoodItem) => sum + (food.calories || 0), 0);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.mealType) {
      newErrors.mealType = "Meal type is required";
    }

    if (formData.foods.length === 0 || formData.foods.every((food: FoodItem) => !food.name.trim())) {
      newErrors.foods = "At least one food item is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    const foodLogData = {
      ...formData,
      foods: formData.foods.filter((food: FoodItem) => food.name.trim()),
      totalCalories,
      userId: "current-user-id" // In real app, this would come from auth context
    };

    // In real app, this would make API call to create/update food log
    console.log("Submitting food log:", foodLogData);
    onClose();
  };

  const getMealTypeLabel = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="food-log-modal">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2" data-testid="food-log-modal-title">
            <Utensils className="w-6 h-6 text-primary" />
            <span>{existingLog ? "Edit Meal" : "Log Meal"}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Meal Type and Time */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Meal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="meal-type" className="text-sm font-medium">
                    Meal Type *
                  </Label>
                  <Select 
                    value={formData.mealType} 
                    onValueChange={(value) => setFormData({ ...formData, mealType: value })}
                  >
                    <SelectTrigger className={errors.mealType ? "border-destructive" : ""} data-testid="meal-type-select">
                      <SelectValue placeholder="Select meal type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="breakfast">Breakfast</SelectItem>
                      <SelectItem value="lunch">Lunch</SelectItem>
                      <SelectItem value="dinner">Dinner</SelectItem>
                      <SelectItem value="snack">Snack</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.mealType && (
                    <p className="text-sm text-destructive mt-1" data-testid="meal-type-error">
                      {errors.mealType}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="logged-at" className="text-sm font-medium">
                    Time
                  </Label>
                  <Input
                    id="logged-at"
                    type="datetime-local"
                    value={formData.loggedAt}
                    onChange={(e) => setFormData({ ...formData, loggedAt: e.target.value })}
                    data-testid="logged-at-input"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Food Items */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Food Items</CardTitle>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Total Calories</p>
                  <p className="text-xl font-bold text-primary" data-testid="total-calories">
                    {totalCalories}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search Bar */}
              {searchQuery && (
                <div className="relative">
                  <div className="absolute top-full left-0 right-0 bg-card border border-border rounded-md shadow-lg z-10 max-h-48 overflow-y-auto">
                    {searchResults.map((result, index) => (
                      <button
                        key={index}
                        className="w-full text-left p-3 hover:bg-muted transition-colors flex items-center justify-between"
                        onClick={() => selectFoodFromSearch(0, result)}
                        data-testid={`search-result-${index}`}
                      >
                        <span>{result.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {result.calories} cal
                        </Badge>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Food List */}
              <div className="space-y-3">
                {formData.foods.map((food: FoodItem, index: number) => (
                  <div key={food.id} className="flex items-center space-x-3 p-3 border border-border rounded-lg" data-testid={`food-item-${index}`}>
                    <div className="flex-grow grid grid-cols-3 gap-3">
                      <div className="col-span-2 relative">
                        <Input
                          type="text"
                          placeholder="Search or enter food name..."
                          value={food.name}
                          onChange={(e) => {
                            updateFood(food.id, "name", e.target.value);
                            if (index === 0) setSearchQuery(e.target.value);
                          }}
                          data-testid={`food-name-${index}`}
                        />
                      </div>
                      <div>
                        <Input
                          type="number"
                          placeholder="Calories"
                          value={food.calories || ""}
                          onChange={(e) => updateFood(food.id, "calories", parseInt(e.target.value) || 0)}
                          data-testid={`food-calories-${index}`}
                        />
                      </div>
                    </div>
                    {formData.foods.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeFood(food.id)}
                        data-testid={`remove-food-${index}`}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {errors.foods && (
                <p className="text-sm text-destructive" data-testid="foods-error">
                  {errors.foods}
                </p>
              )}

              <Button
                type="button"
                variant="outline"
                onClick={addFood}
                className="w-full"
                data-testid="add-food-button"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Another Food
              </Button>
            </CardContent>
          </Card>

          {/* Medication Compatibility Preview */}
          {formData.mealType && totalCalories > 0 && (
            <Card className="bg-accent/50">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-4 h-4 bg-accent-foreground rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-accent">i</span>
                  </div>
                  <h4 className="font-semibold text-accent-foreground">Medication Compatibility</h4>
                </div>
                <p className="text-sm text-accent-foreground">
                  This {getMealTypeLabel(formData.mealType).toLowerCase()} appears compatible with your current medications. 
                  Check your reminder schedule for optimal timing.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={onClose}
              data-testid="cancel-food-log-button"
            >
              Cancel
            </Button>
            <Button
              className="btn-primary"
              onClick={handleSubmit}
              data-testid="save-food-log-button"
            >
              {existingLog ? "Update Meal" : "Log Meal"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
