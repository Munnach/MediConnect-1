import { useState } from "react";
import { Plus, X, Clock, Calendar, Pill, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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

interface ReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  reminder?: any; // In real app, this would be typed from schema
}

export default function ReminderModal({ isOpen, onClose, reminder }: ReminderModalProps) {
  const [formData, setFormData] = useState({
    medicineName: reminder?.medicineName || "",
    dosage: reminder?.dosage || "",
    frequency: reminder?.frequency || "daily",
    times: reminder?.times || [""],
    instructions: reminder?.instructions || "",
    startDate: reminder?.startDate || new Date().toISOString().split('T')[0],
    endDate: reminder?.endDate || "",
    isEnabled: reminder?.isEnabled ?? true
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const addTime = () => {
    setFormData({
      ...formData,
      times: [...formData.times, ""]
    });
  };

  const removeTime = (index: number) => {
    setFormData({
      ...formData,
      times: formData.times.filter((_: any, i: number) => i !== index)
    });
  };

  const updateTime = (index: number, value: string) => {
    const newTimes = [...formData.times];
    newTimes[index] = value;
    setFormData({
      ...formData,
      times: newTimes
    });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.medicineName.trim()) {
      newErrors.medicineName = "Medicine name is required";
    }

    if (!formData.dosage.trim()) {
      newErrors.dosage = "Dosage is required";
    }

    if (formData.times.some((time: string) => !time.trim())) {
      newErrors.times = "All reminder times must be specified";
    }

    if (!formData.startDate) {
      newErrors.startDate = "Start date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    const reminderData = {
      ...formData,
      times: formData.times.filter((time: string) => time.trim()),
      userId: "current-user-id" // In real app, this would come from auth context
    };

    // In real app, this would make API call to create/update reminder
    console.log("Submitting reminder:", reminderData);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="reminder-modal">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2" data-testid="reminder-modal-title">
            <Bell className="w-6 h-6 text-primary" />
            <span>{reminder ? "Edit Reminder" : "Add New Reminder"}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Medicine Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Pill className="w-5 h-5" />
                <span>Medicine Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="medicine-name" className="text-sm font-medium">
                  Medicine Name *
                </Label>
                <Input
                  id="medicine-name"
                  type="text"
                  placeholder="e.g., Metformin 500mg"
                  value={formData.medicineName}
                  onChange={(e) => setFormData({ ...formData, medicineName: e.target.value })}
                  className={errors.medicineName ? "border-destructive" : ""}
                  data-testid="medicine-name-input"
                />
                {errors.medicineName && (
                  <p className="text-sm text-destructive mt-1" data-testid="medicine-name-error">
                    {errors.medicineName}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="dosage" className="text-sm font-medium">
                  Dosage *
                </Label>
                <Input
                  id="dosage"
                  type="text"
                  placeholder="e.g., 1 tablet, 500mg"
                  value={formData.dosage}
                  onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                  className={errors.dosage ? "border-destructive" : ""}
                  data-testid="dosage-input"
                />
                {errors.dosage && (
                  <p className="text-sm text-destructive mt-1" data-testid="dosage-error">
                    {errors.dosage}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="instructions" className="text-sm font-medium">
                  Instructions
                </Label>
                <Textarea
                  id="instructions"
                  placeholder="e.g., Take with food, after meals"
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                  data-testid="instructions-input"
                />
              </div>
            </CardContent>
          </Card>

          {/* Schedule Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Clock className="w-5 h-5" />
                <span>Schedule</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="frequency" className="text-sm font-medium">
                  Frequency
                </Label>
                <Select value={formData.frequency} onValueChange={(value) => setFormData({ ...formData, frequency: value })}>
                  <SelectTrigger data-testid="frequency-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="as-needed">As Needed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-sm font-medium">
                    Reminder Times *
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addTime}
                    data-testid="add-time-button"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Time
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.times.map((time: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2" data-testid={`time-input-${index}`}>
                      <Input
                        type="time"
                        value={time}
                        onChange={(e) => updateTime(index, e.target.value)}
                        className="flex-grow"
                        data-testid={`time-value-${index}`}
                      />
                      {formData.times.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeTime(index)}
                          data-testid={`remove-time-${index}`}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
                {errors.times && (
                  <p className="text-sm text-destructive mt-1" data-testid="times-error">
                    {errors.times}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="start-date" className="text-sm font-medium">
                    Start Date *
                  </Label>
                  <Input
                    id="start-date"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className={errors.startDate ? "border-destructive" : ""}
                    data-testid="start-date-input"
                  />
                  {errors.startDate && (
                    <p className="text-sm text-destructive mt-1" data-testid="start-date-error">
                      {errors.startDate}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="end-date" className="text-sm font-medium">
                    End Date (Optional)
                  </Label>
                  <Input
                    id="end-date"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    min={formData.startDate}
                    data-testid="end-date-input"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Settings */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="is-enabled" className="text-sm font-medium">
                    Enable Reminder
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    You can disable this reminder without deleting it
                  </p>
                </div>
                <Switch
                  id="is-enabled"
                  checked={formData.isEnabled}
                  onCheckedChange={(checked) => setFormData({ ...formData, isEnabled: checked })}
                  data-testid="is-enabled-switch"
                />
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={onClose}
              data-testid="cancel-reminder-button"
            >
              Cancel
            </Button>
            <Button
              className="btn-primary"
              onClick={handleSubmit}
              data-testid="save-reminder-button"
            >
              {reminder ? "Update Reminder" : "Create Reminder"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
