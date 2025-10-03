import { Link } from "wouter";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface MedicineCardProps {
  listing: {
    id: string;
    name: string;
    price: number;
    description: string;
    seller: {
      initials: string;
      name: string;
    };
    image: string;
    verified: boolean;
  };
  onAddToCart: () => void;
}

export default function MedicineCard({ listing, onAddToCart }: MedicineCardProps) {
  return (
    <Card className="overflow-hidden card-hover cursor-pointer" data-testid={`medicine-card-${listing.id}`}>
      <Link href={`/medicine/${listing.id}`}>
        <img
          src={listing.image}
          alt={listing.name}
          className="w-full h-48 object-cover"
          data-testid={`medicine-image-${listing.id}`}
        />
      </Link>
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-lg text-foreground" data-testid={`medicine-name-${listing.id}`}>
            {listing.name}
          </h3>
          <span className="text-xl font-bold text-primary" data-testid={`medicine-price-${listing.id}`}>
            ${listing.price.toFixed(2)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mb-3" data-testid={`medicine-description-${listing.id}`}>
          {listing.description}
        </p>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
              <span className="text-xs font-semibold" data-testid={`seller-initials-${listing.id}`}>
                {listing.seller.initials}
              </span>
            </div>
            <span className="text-sm text-muted-foreground" data-testid={`seller-name-${listing.id}`}>
              {listing.seller.name}
            </span>
          </div>
          {listing.verified && (
            <Badge className="badge-success" data-testid={`verified-badge-${listing.id}`}>
              Verified
            </Badge>
          )}
        </div>
        <Button 
          className="w-full btn-primary" 
          onClick={(e) => {
            e.preventDefault();
            onAddToCart();
          }}
          data-testid={`add-to-cart-${listing.id}`}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}
