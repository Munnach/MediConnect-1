import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { 
  ShoppingCart, 
  Heart, 
  ArrowLeft, 
  Pill, 
  Clock, 
  Utensils,
  CheckCircle,
  AlertTriangle,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";

export default function MedicineDetail() {
  const { id } = useParams();

  // Fetch medicine details - in real app this would use the actual API
  const { data: medicine, isLoading } = useQuery({
    queryKey: ["/api/medicines", id],
    queryFn: async () => {
      // This would be the actual API call
      return null;
    }
  });

  // Mock medicine data for display
  const mockMedicine = {
    id: id,
    name: "Metformin 500mg",
    genericName: "Metformin Hydrochloride", 
    strength: "500mg",
    form: "Tablet",
    price: 12.99,
    quantity: 60,
    expiryDate: "March 2025",
    condition: "Sealed & Unused",
    description: "Used to treat type 2 diabetes. Helps control blood sugar levels.",
    instructions: "Take 1-2 tablets twice daily with meals",
    foodCompatibility: {
      safe: ["Complex carbohydrates", "Lean proteins", "Vegetables", "Fruits (moderate amounts)"],
      warning: ["Large amounts of alcohol"],
      avoid: ["Excessive alcohol consumption"]
    },
    sideEffects: ["Nausea", "Diarrhea", "Metallic taste", "Stomach upset"],
    seller: {
      initials: "AS",
      name: "Alex S.",
      rating: 4.8,
      reviews: 127,
      verified: true
    },
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
  };

  const addToCart = () => {
    console.log(`Adding medicine ${id} to cart`);
  };

  const saveForLater = () => {
    console.log(`Saving medicine ${id} for later`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded mb-4"></div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="h-64 bg-muted rounded"></div>
              <div className="md:col-span-2 space-y-4">
                <div className="h-6 bg-muted rounded"></div>
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <Link href="/marketplace">
          <Button variant="ghost" className="mb-6" data-testid="back-button">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Marketplace
          </Button>
        </Link>

        {/* Medicine Details */}
        <Card>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Medicine Image */}
              <div>
                <img
                  src={mockMedicine.image}
                  alt={mockMedicine.name}
                  className="w-full rounded-xl shadow-md mb-4"
                  data-testid="medicine-image"
                />
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Price</span>
                    <span className="text-2xl font-bold text-primary" data-testid="medicine-price">
                      ${mockMedicine.price.toFixed(2)}
                    </span>
                  </div>
                  <Button 
                    className="w-full btn-primary" 
                    onClick={addToCart}
                    data-testid="add-to-cart-button"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={saveForLater}
                    data-testid="save-for-later-button"
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Save for Later
                  </Button>
                </div>
              </div>

              {/* Medicine Information */}
              <div className="md:col-span-2 space-y-6">
                {/* Header */}
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="medicine-name">
                    {mockMedicine.name}
                  </h1>
                  <p className="text-lg text-muted-foreground" data-testid="medicine-description">
                    {mockMedicine.description}
                  </p>
                </div>

                {/* Basic Info */}
                <div>
                  <h2 className="text-lg font-bold text-foreground mb-3" data-testid="basic-info-title">
                    Basic Information
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Generic Name</p>
                      <p className="font-medium text-foreground" data-testid="generic-name">
                        {mockMedicine.genericName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Strength</p>
                      <p className="font-medium text-foreground" data-testid="strength">
                        {mockMedicine.strength}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Form</p>
                      <p className="font-medium text-foreground" data-testid="form">
                        {mockMedicine.form}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Quantity Available</p>
                      <p className="font-medium text-foreground" data-testid="quantity">
                        {mockMedicine.quantity} tablets
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Expiry Date</p>
                      <p className="font-medium text-foreground" data-testid="expiry-date">
                        {mockMedicine.expiryDate}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Condition</p>
                      <Badge className="badge-success" data-testid="condition-badge">
                        {mockMedicine.condition}
                      </Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Usage Instructions */}
                <div>
                  <h2 className="text-lg font-bold text-foreground mb-3" data-testid="instructions-title">
                    Taking Instructions
                  </h2>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <Pill className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <p className="font-medium text-foreground mb-1">Dosage</p>
                        <p className="text-sm text-muted-foreground" data-testid="dosage-instructions">
                          {mockMedicine.instructions}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Clock className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <p className="font-medium text-foreground mb-1">Best Time</p>
                        <p className="text-sm text-muted-foreground" data-testid="timing-instructions">
                          Morning and evening with breakfast and dinner
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Utensils className="w-5 h-5 text-secondary mt-1" />
                      <div>
                        <p className="font-medium text-foreground mb-1">Food Instructions</p>
                        <p className="text-sm text-muted-foreground" data-testid="food-instructions">
                          Take with food to reduce stomach upset. Best with complex carbohydrates.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Food Compatibility */}
                <div>
                  <h2 className="text-lg font-bold text-foreground mb-3" data-testid="compatibility-title">
                    Food Compatibility
                  </h2>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-success/10">
                      <p className="font-medium text-success mb-1" data-testid="safe-foods-title">
                        <CheckCircle className="w-4 h-4 inline mr-2" />
                        Safe Foods
                      </p>
                      <p className="text-sm text-muted-foreground" data-testid="safe-foods-list">
                        {mockMedicine.foodCompatibility.safe.join(", ")}
                      </p>
                    </div>
                    {mockMedicine.foodCompatibility.warning.length > 0 && (
                      <div className="p-3 rounded-lg bg-warning/10">
                        <p className="font-medium text-warning mb-1" data-testid="warning-foods-title">
                          <AlertTriangle className="w-4 h-4 inline mr-2" />
                          Use Caution
                        </p>
                        <p className="text-sm text-muted-foreground" data-testid="warning-foods-list">
                          {mockMedicine.foodCompatibility.warning.join(", ")}
                        </p>
                      </div>
                    )}
                    {mockMedicine.foodCompatibility.avoid.length > 0 && (
                      <div className="p-3 rounded-lg bg-destructive/10">
                        <p className="font-medium text-destructive mb-1" data-testid="avoid-foods-title">
                          <AlertTriangle className="w-4 h-4 inline mr-2" />
                          Avoid
                        </p>
                        <p className="text-sm text-muted-foreground" data-testid="avoid-foods-list">
                          {mockMedicine.foodCompatibility.avoid.join(", ")}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Side Effects */}
                <div>
                  <h2 className="text-lg font-bold text-foreground mb-3" data-testid="side-effects-title">
                    Common Side Effects
                  </h2>
                  <div className="grid grid-cols-2 gap-2">
                    {mockMedicine.sideEffects.map((effect, index) => (
                      <div 
                        key={index} 
                        className="text-sm text-muted-foreground" 
                        data-testid={`side-effect-${index}`}
                      >
                        • {effect}
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Seller Information */}
                <div>
                  <h2 className="text-lg font-bold text-foreground mb-3" data-testid="seller-info-title">
                    Seller Information
                  </h2>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                      <span className="font-semibold" data-testid="seller-initials">
                        {mockMedicine.seller.initials}
                      </span>
                    </div>
                    <div className="flex-grow">
                      <p className="font-semibold text-foreground" data-testid="seller-name">
                        {mockMedicine.seller.name}
                      </p>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        {mockMedicine.seller.verified && (
                          <Badge className="badge-success" data-testid="verified-seller-badge">
                            Verified Seller
                          </Badge>
                        )}
                        <span className="flex items-center" data-testid="seller-rating">
                          <Star className="w-3 h-3 text-warning mr-1" />
                          {mockMedicine.seller.rating} rating ({mockMedicine.seller.reviews} reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
