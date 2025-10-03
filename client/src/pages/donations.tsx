import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Heart, Gift, Search, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Donations() {
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch available donations
  const { data: donations = [] } = useQuery({
    queryKey: ["/api/donations"],
    queryFn: async () => {
      // This would be the actual API response
      return [];
    }
  });

  // Mock donations for display (empty state would show in real implementation)
  const mockDonations = [
    {
      id: "1",
      medicineName: "Ibuprofen 200mg",
      quantity: 100,
      expiryDate: "November 2025",
      condition: "Sealed & Unused",
      location: "Los Angeles, CA",
      postedDate: "2 days ago"
    },
    {
      id: "2", 
      medicineName: "Amoxicillin 500mg",
      quantity: 24,
      expiryDate: "September 2025",
      condition: "Sealed & Unused",
      location: "New York, NY",
      postedDate: "1 week ago"
    },
    {
      id: "3",
      medicineName: "Cetirizine 10mg", 
      quantity: 60,
      expiryDate: "February 2026",
      condition: "Sealed & Unused",
      location: "Chicago, IL",
      postedDate: "3 days ago"
    }
  ];

  const submitDonation = (formData: any) => {
    // In real app, this would submit to API
    console.log("Submitting donation:", formData);
    setShowDonationForm(false);
  };

  const requestDonation = (donationId: string) => {
    // In real app, this would submit request to API
    console.log("Requesting donation:", donationId);
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full mb-4">
            <Heart className="w-8 h-8 text-secondary-foreground" data-testid="donations-icon" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-3" data-testid="donations-title">
            Medicine Donation Program
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="donations-description">
            Help others access affordable healthcare by donating your unused medicines or find free medicines you need
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Donate Section */}
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Gift className="w-6 h-6 text-secondary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground" data-testid="donate-title">
                  Donate Medicines
                </h2>
              </div>
              <p className="text-muted-foreground mb-6" data-testid="donate-description">
                Have unused medications? Help someone in need by donating them for free. All donations are verified for safety.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-foreground">Free to list and donate</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-foreground">Help those who can't afford medicines</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-foreground">Verified and safe donation process</span>
                </li>
              </ul>
              <Dialog open={showDonationForm} onOpenChange={setShowDonationForm}>
                <DialogTrigger asChild>
                  <Button className="w-full btn-secondary" data-testid="list-donation-button">
                    <Gift className="w-4 h-4 mr-2" />
                    List Medicine for Donation
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md" data-testid="donation-form-modal">
                  <DialogHeader>
                    <DialogTitle data-testid="donation-form-title">Donate Medicine</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="medicine-name">Medicine Name</Label>
                      <Input 
                        id="medicine-name" 
                        placeholder="e.g., Ibuprofen 200mg" 
                        data-testid="donation-medicine-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input 
                        id="quantity" 
                        type="number" 
                        placeholder="100" 
                        data-testid="donation-quantity"
                      />
                    </div>
                    <div>
                      <Label htmlFor="expiry-date">Expiry Date</Label>
                      <Input 
                        id="expiry-date" 
                        placeholder="MM/YYYY" 
                        data-testid="donation-expiry-date"
                      />
                    </div>
                    <div>
                      <Label htmlFor="condition">Condition</Label>
                      <Select>
                        <SelectTrigger data-testid="donation-condition-select">
                          <SelectValue placeholder="Select condition" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sealed">Sealed & Unused</SelectItem>
                          <SelectItem value="opened">Opened but Unused</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input 
                        id="location" 
                        placeholder="City, State" 
                        data-testid="donation-location"
                      />
                    </div>
                    <Button 
                      className="w-full btn-secondary" 
                      onClick={() => submitDonation({})}
                      data-testid="submit-donation-button"
                    >
                      Submit Donation
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* Request Section */}
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground" data-testid="request-title">
                  Request Medicines
                </h2>
              </div>
              <p className="text-muted-foreground mb-6" data-testid="request-description">
                Browse available donated medicines and request what you need. All requests are confidential and free.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-foreground">Free medicines from community</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-foreground">Confidential request process</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-foreground">Quality-checked medications</span>
                </li>
              </ul>
              <Button className="w-full btn-primary" data-testid="browse-donations-button">
                <Search className="w-4 h-4 mr-2" />
                Browse Donations
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search donated medicines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="search-donations-input"
            />
          </div>
        </div>

        {/* Available Donations */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="available-donations-title">
            Recently Donated Medicines
          </h2>
        </div>

        {/* Donations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockDonations.map((donation) => (
            <Card 
              key={donation.id} 
              className="border-secondary hover:shadow-lg transition-shadow card-hover"
              data-testid={`donation-card-${donation.id}`}
            >
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <Badge className="badge-success" data-testid={`donation-badge-${donation.id}`}>
                    Free Donation
                  </Badge>
                  <span className="text-sm text-muted-foreground" data-testid={`donation-date-${donation.id}`}>
                    {donation.postedDate}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2" data-testid={`donation-name-${donation.id}`}>
                  {donation.medicineName}
                </h3>
                <p className="text-sm text-muted-foreground mb-3" data-testid={`donation-description-${donation.id}`}>
                  {donation.quantity} tablets remaining, expires {donation.expiryDate}
                </p>
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                  <span className="text-xs text-muted-foreground flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    Location
                  </span>
                  <span className="text-xs font-medium" data-testid={`donation-location-${donation.id}`}>
                    {donation.location}
                  </span>
                </div>
                <Button
                  variant="outline"
                  className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                  onClick={() => requestDonation(donation.id)}
                  data-testid={`request-donation-${donation.id}`}
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Request This
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {donations.length === 0 && mockDonations.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No donations available</h3>
              <p className="text-muted-foreground">
                Be the first to donate medicines to help your community
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
