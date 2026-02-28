import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Star, MapPin, ShieldCheck, Heart, ShoppingCart } from "lucide-react";
import { Product } from "@/data/mockData";
import { useLanguage } from "@/contexts/LanguageContext";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onToggleFavorite?: (productId: string) => void;
  isFavorite?: boolean;
}

export const ProductCard = ({ 
  product, 
  onAddToCart, 
  onToggleFavorite, 
  isFavorite = false 
}: ProductCardProps) => {
  const { t } = useLanguage();
  return (
    <Card className="group hover:shadow-soft transition-all duration-200 hover:scale-105 overflow-hidden">
      <CardContent className="p-4">
        {/* Product Image & Favorite */}
        <div className="relative mb-3">
          <div className="w-full h-32 bg-gradient-warm rounded-lg flex items-center justify-center text-4xl mb-2">
            {product.image}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
            onClick={() => onToggleFavorite?.(product.id)}
          >
            <Heart 
              className={`h-4 w-4 ${isFavorite ? 'fill-primary text-primary' : 'text-muted-foreground'}`} 
            />
          </Button>
          
          {/* Stock Status */}
          <Badge 
            variant={product.stock > 50 ? "default" : product.stock > 0 ? "secondary" : "destructive"}
            className="absolute top-2 left-2"
          >
            {product.stock > 50 ? t("product.inStock") : product.stock > 0 ? "Low Stock" : t("product.outOfStock")}
          </Badge>
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
          
          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-primary">₹{product.price}</span>
              <span className="text-sm text-muted-foreground">/{product.unit}</span>
            </div>
            <Badge variant="outline">{product.category}</Badge>
          </div>

          {/* Supplier Info */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="flex items-center space-x-1">
              <span className="text-sm font-medium">{product.supplier.name}</span>
              {product.supplier.verified && (
                <ShieldCheck className="h-4 w-4 text-success" />
              )}
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span>{product.supplier.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{product.supplier.distance}km</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full" 
          variant="warm"
          onClick={() => onAddToCart?.(product)}
          disabled={product.stock === 0}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {t("product.addToCart")}
        </Button>
      </CardFooter>
    </Card>
  );
};