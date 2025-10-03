import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  Plus, 
  Clock, 
  Calendar,
  Edit,
  Trash2,
  Bell,
  Settings,
  Lightbulb
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import ReminderModal from "@/components/reminder-modal";

export default function Reminders() {
  const [showReminderModal, setShowReminderModal] = useState(false);

  // Mock data - in real app this would come from API
  const activeReminders = [
    {
      id: "1",
      medicineName: "Metformin 500mg",
      dosage: "2 tablets, twice daily",
      times: ["8:00 AM", "8:00 PM"],
      frequency: "Daily",
      instructions: "Take with food",
      isEnabled: true,
      nextDose: "4 hours"
    },
    {
      id: "2", 
      medicineName: "Lisinopril 10mg",
      dosage: "1 tablet, once daily",
      times: ["8:00 AM"],
      frequency: "Daily", 
      instructions: "After breakfast",
      isEnabled: true,
      nextDose: "18 hours"
    },
    {
      id: "3",
      medicineName: "Vitamin D3 1000 IU",
      dosage: "1 capsule, once daily",
      times: ["9:00 PM"],
      frequency: "Daily",
      instructions: "Before bedtime",
      isEnabled: true,
      nextDose: "7 hours"
    }
  ];

  const adherenceData = {
    percentage: 85,
    taken: 34,
    total: 40,
    missed: 6,
    streak: 15
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="reminders-title">
              Medication Reminders
            </h1>
            <p className="text-muted-foreground" data-testid="reminders-description">
              Manage your medication schedule and never miss a dose
            </p>
          </div>
          <Button 
            className="btn-primary mt-4 md:mt-0"
            onClick={() => setShowReminderModal(true)}
            data-testid="add-reminder-button"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Reminder
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Active Reminders */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle data-testid="active-reminders-title">Active Reminders</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeReminders.map((reminder) => (
                  <div
                    key={reminder.id}
                    className="p-4 rounded-lg border border-border hover:border-primary transition"
                    data-testid={`reminder-${reminder.id}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-grow">
                        <h4 className="font-semibold text-foreground text-lg mb-1" data-testid={`reminder-name-${reminder.id}`}>
                          {reminder.medicineName}
                        </h4>
                        <p className="text-sm text-muted-foreground" data-testid={`reminder-dosage-${reminder.id}`}>
                          {reminder.dosage}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-primary"
                          data-testid={`edit-reminder-${reminder.id}`}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-destructive"
                          data-testid={`delete-reminder-${reminder.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div className="flex items-center space-x-2 text-sm">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">Times:</span>
                        <span className="font-medium" data-testid={`reminder-times-${reminder.id}`}>
                          {reminder.times.join(", ")}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">Frequency:</span>
                        <span className="font-medium" data-testid={`reminder-frequency-${reminder.id}`}>
                          {reminder.frequency}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm mb-3">
                      <Bell className="w-4 h-4 text-secondary" />
                      <span className="text-muted-foreground">Instructions:</span>
                      <span className="font-medium" data-testid={`reminder-instructions-${reminder.id}`}>
                        {reminder.instructions}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <span className="text-sm text-muted-foreground" data-testid={`next-dose-${reminder.id}`}>
                        Next dose in {reminder.nextDose}
                      </span>
                      <div className="flex items-center space-x-2">
                        <Label htmlFor={`enabled-${reminder.id}`} className="text-sm font-medium">
                          Enabled
                        </Label>
                        <Switch 
                          id={`enabled-${reminder.id}`}
                          checked={reminder.isEnabled}
                          data-testid={`enabled-switch-${reminder.id}`}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Reminder Stats & Settings */}
          <div className="space-y-6">
            {/* Adherence Stats */}
            <Card>
              <CardHeader>
                <CardTitle data-testid="adherence-title">This Week's Adherence</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="hsl(var(--muted))"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="hsl(var(--secondary))"
                        strokeWidth="8"
                        strokeDasharray="251.2"
                        strokeDashoffset={251.2 * (1 - adherenceData.percentage / 100)}
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-foreground" data-testid="adherence-percentage">
                          {adherenceData.percentage}%
                        </div>
                        <div className="text-xs text-muted-foreground">Adherence</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Doses taken</span>
                    <span className="font-semibold text-foreground" data-testid="doses-taken">
                      {adherenceData.taken}/{adherenceData.total}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Missed doses</span>
                    <span className="font-semibold text-warning" data-testid="missed-doses">
                      {adherenceData.missed}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Current streak</span>
                    <span className="font-semibold text-success" data-testid="current-streak">
                      {adherenceData.streak} days
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Tips */}
            <Card className="bg-accent">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-accent-foreground" />
                  <h3 className="font-bold text-accent-foreground" data-testid="tip-title">
                    Quick Tip
                  </h3>
                </div>
                <p className="text-sm text-accent-foreground" data-testid="tip-content">
                  Set reminders 30 minutes before mealtime to take medications with food for better absorption.
                </p>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2" data-testid="notification-settings-title">
                  <Settings className="w-5 h-5" />
                  <span>Notification Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="push-notifications" className="text-sm font-medium">
                    Push Notifications
                  </Label>
                  <Switch id="push-notifications" defaultChecked data-testid="push-notifications-switch" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="email-reminders" className="text-sm font-medium">
                    Email Reminders
                  </Label>
                  <Switch id="email-reminders" data-testid="email-reminders-switch" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="sms-alerts" className="text-sm font-medium">
                    SMS Alerts
                  </Label>
                  <Switch id="sms-alerts" defaultChecked data-testid="sms-alerts-switch" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Reminder Modal */}
      <ReminderModal
        isOpen={showReminderModal}
        onClose={() => setShowReminderModal(false)}
      />
    </div>
  );
}
