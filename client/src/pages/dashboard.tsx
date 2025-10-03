import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  Clock, 
  Pill, 
  Heart, 
  Flame, 
  Camera, 
  PlusCircle, 
  ClipboardList, 
  CheckCircle,
  Bell,
  AlertTriangle,
  Settings,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import PrescriptionUpload from "@/components/prescription-upload";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showPrescriptionUpload, setShowPrescriptionUpload] = useState(false);

  // Mock data - in real app this would come from APIs
  const stats = {
    activeReminders: 8,
    medicationsTracked: 12,
    donationsListed: 247,
    streakDays: 15
  };

  const todaySchedule = [
    {
      id: "1",
      medicineName: "Lisinopril 10mg",
      time: "8:00 AM",
      status: "taken",
      instructions: "After breakfast",
      dosage: "1 tablet"
    },
    {
      id: "2",
      medicineName: "Metformin 500mg", 
      time: "12:30 PM",
      status: "due",
      instructions: "With lunch",
      dosage: "2 tablets"
    },
    {
      id: "3",
      medicineName: "Aspirin 81mg",
      time: "8:00 PM",
      status: "upcoming",
      instructions: "After dinner",
      dosage: "1 tablet"
    },
    {
      id: "4",
      medicineName: "Vitamin D3 1000 IU",
      time: "9:00 PM", 
      status: "upcoming",
      instructions: "Before bed",
      dosage: "1 capsule"
    }
  ];

  const refillAlerts = [
    { id: "1", medicineName: "Metformin 500mg", daysLeft: 5 },
    { id: "2", medicineName: "Lisinopril 10mg", daysLeft: 7 },
    { id: "3", medicineName: "Vitamin D3 1000 IU", daysLeft: 10 }
  ];

  const adherencePercentage = 85;
  const adherenceData = {
    taken: 34,
    total: 40,
    missed: 6,
    streak: 15
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary text-white">
      {/* Hero Section */}
      <div className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="hero-title">
                Your Health, Simplified
              </h1>
              <p className="text-lg mb-6 opacity-90" data-testid="hero-description">
                Manage medications, track wellness, and access affordable medicines all in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  className="bg-card text-primary hover:bg-card/90"
                  onClick={() => setShowPrescriptionUpload(true)}
                  data-testid="upload-prescription-button"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Upload Prescription
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary"
                  data-testid="browse-marketplace-button"
                >
                  <ClipboardList className="w-4 h-4 mr-2" />
                  Browse Marketplace
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Healthcare and medication management"
                className="rounded-xl shadow-2xl"
                data-testid="hero-image"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-4 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="card-hover" data-testid="stat-active-reminders">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-2xl font-bold text-foreground">{stats.activeReminders}</span>
                </div>
                <h3 className="text-muted-foreground font-medium">Active Reminders</h3>
                <p className="text-sm text-muted-foreground mt-1">2 due today</p>
              </CardContent>
            </Card>

            <Card className="card-hover" data-testid="stat-medications">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <Pill className="w-6 h-6 text-secondary" />
                  </div>
                  <span className="text-2xl font-bold text-foreground">{stats.medicationsTracked}</span>
                </div>
                <h3 className="text-muted-foreground font-medium">Medications</h3>
                <p className="text-sm text-muted-foreground mt-1">3 need refill</p>
              </CardContent>
            </Card>

            <Card className="card-hover" data-testid="stat-donations">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                    <Heart className="w-6 h-6 text-success" />
                  </div>
                  <span className="text-2xl font-bold text-foreground">{stats.donationsListed}</span>
                </div>
                <h3 className="text-muted-foreground font-medium">Donations Available</h3>
                <p className="text-sm text-muted-foreground mt-1">Browse free medicines</p>
              </CardContent>
            </Card>

            <Card className="card-hover" data-testid="stat-streak">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                    <Flame className="w-6 h-6 text-warning" />
                  </div>
                  <span className="text-2xl font-bold text-foreground">{stats.streakDays}</span>
                </div>
                <h3 className="text-muted-foreground font-medium">Day Streak</h3>
                <p className="text-sm text-muted-foreground mt-1">Keep it going!</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="bg-background text-foreground px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold" data-testid="dashboard-title">
              My Dashboard
            </h2>
            <Button variant="outline" data-testid="settings-button">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
              <TabsTrigger value="medications" data-testid="tab-medications">My Medications</TabsTrigger>
              <TabsTrigger value="orders" data-testid="tab-orders">Order History</TabsTrigger>
              <TabsTrigger value="profile" data-testid="tab-profile">Profile</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Today's Schedule */}
                <div className="md:col-span-2">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle data-testid="schedule-title">Today's Medication Schedule</CardTitle>
                        <span className="text-sm text-muted-foreground" data-testid="current-date">
                          {new Date().toLocaleDateString()}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {todaySchedule.map((schedule) => (
                        <div
                          key={schedule.id}
                          className={`flex items-start space-x-4 p-4 rounded-lg transition-colors ${
                            schedule.status === "due"
                              ? "bg-primary/10 border-2 border-primary"
                              : "bg-muted/50 hover:bg-muted/70"
                          }`}
                          data-testid={`schedule-item-${schedule.id}`}
                        >
                          <div className="flex-shrink-0">
                            <div
                              className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                schedule.status === "taken"
                                  ? "bg-success text-success-foreground"
                                  : schedule.status === "due"
                                  ? "bg-primary text-primary-foreground animate-pulse"
                                  : "bg-muted-foreground/20 text-muted-foreground"
                              }`}
                            >
                              {schedule.status === "taken" ? (
                                <CheckCircle className="w-5 h-5" />
                              ) : schedule.status === "due" ? (
                                <Bell className="w-5 h-5" />
                              ) : (
                                <Clock className="w-5 h-5" />
                              )}
                            </div>
                          </div>
                          <div className="flex-grow">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-foreground" data-testid={`medicine-name-${schedule.id}`}>
                                {schedule.medicineName}
                              </h4>
                              <Badge
                                variant={
                                  schedule.status === "taken"
                                    ? "default"
                                    : schedule.status === "due"
                                    ? "secondary"
                                    : "outline"
                                }
                                className={schedule.status === "due" ? "badge-primary" : ""}
                                data-testid={`status-${schedule.id}`}
                              >
                                {schedule.status === "taken" ? "Taken" : 
                                 schedule.status === "due" ? "Due Now" : "Upcoming"}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2" data-testid={`time-${schedule.id}`}>
                              {schedule.time}
                            </p>
                            <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                              <span>
                                <ClipboardList className="w-3 h-3 inline mr-1" />
                                {schedule.instructions}
                              </span>
                              <span>
                                <Pill className="w-3 h-3 inline mr-1" />
                                {schedule.dosage}
                              </span>
                            </div>
                            {schedule.status === "due" && (
                              <div className="flex space-x-2">
                                <Button size="sm" className="btn-primary" data-testid={`mark-taken-${schedule.id}`}>
                                  Mark as Taken
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  data-testid={`snooze-${schedule.id}`}
                                >
                                  Snooze 30min
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions & Refill Alerts */}
                <div className="space-y-6">
                  {/* Quick Actions Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle data-testid="quick-actions-title">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button
                        className="w-full justify-start bg-primary/10 hover:bg-primary/20 text-primary"
                        onClick={() => setShowPrescriptionUpload(true)}
                        data-testid="quick-upload-prescription"
                      >
                        <Camera className="w-4 h-4 mr-3" />
                        Upload Prescription
                      </Button>
                      <Button
                        className="w-full justify-start bg-secondary/10 hover:bg-secondary/20 text-secondary"
                        data-testid="quick-add-reminder"
                      >
                        <PlusCircle className="w-4 h-4 mr-3" />
                        Add Reminder
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full justify-start"
                        data-testid="quick-log-food"
                      >
                        <ClipboardList className="w-4 h-4 mr-3" />
                        Log Food Intake
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Refill Alerts */}
                  <Card className="border-warning">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2" data-testid="refill-alerts-title">
                        <AlertTriangle className="w-5 h-5 text-warning" />
                        <span>Refill Alerts</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {refillAlerts.map((alert) => (
                        <div key={alert.id} className="pb-3 border-b border-border last:border-b-0 last:pb-0" data-testid={`refill-alert-${alert.id}`}>
                          <h4 className="font-semibold text-foreground text-sm" data-testid={`alert-medicine-${alert.id}`}>
                            {alert.medicineName}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1" data-testid={`alert-days-${alert.id}`}>
                            {alert.daysLeft} days remaining
                          </p>
                          <Button
                            variant="link"
                            className="text-xs text-primary p-0 h-auto mt-2"
                            data-testid={`auto-order-${alert.id}`}
                          >
                            Auto-order now
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="medications">
              <Card>
                <CardContent className="p-6">
                  <p className="text-muted-foreground">Medication management coming soon...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="orders">
              <Card>
                <CardContent className="p-6">
                  <p className="text-muted-foreground">Order history coming soon...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="profile">
              <Card>
                <CardContent className="p-6">
                  <p className="text-muted-foreground">Profile settings coming soon...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Prescription Upload Modal */}
      <PrescriptionUpload
        isOpen={showPrescriptionUpload}
        onClose={() => setShowPrescriptionUpload(false)}
      />
    </div>
  );
}
