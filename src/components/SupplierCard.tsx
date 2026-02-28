import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Star, MapPin, ShieldCheck, MessageCircle, Phone } from "lucide-react";
import { Supplier } from "@/data/mockData";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

interface SupplierCardProps {
  supplier: Supplier;
}

export const SupplierCard = ({ supplier }: SupplierCardProps) => {
  const { t } = useLanguage();
  return (
    <Card className="group hover:shadow-soft transition-all duration-200 hover:scale-105">
      <CardContent className="p-6">
        {/* Supplier Avatar & Status */}
        <div className="flex items-start space-x-4 mb-4">
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-warm rounded-full flex items-center justify-center text-2xl">
              {supplier.avatar}
            </div>
            {supplier.verified && (
              <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-success rounded-full flex items-center justify-center">
                <ShieldCheck className="h-4 w-4 text-white" />
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{supplier.name}</h3>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span>{supplier.rating}</span>
              </div>
              <span>•</span>
              <span>{supplier.totalOrders} orders</span>
            </div>
            <div className="flex items-center space-x-1 text-sm text-muted-foreground mt-1">
              <MapPin className="h-3 w-3" />
              <span>{supplier.distance}km away</span>
            </div>
          </div>
        </div>

        {/* Specialties */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {supplier.specialties.map((specialty) => (
              <Badge key={specialty} variant="secondary" className="text-xs">
                {specialty}
              </Badge>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="text-sm text-muted-foreground space-y-1">
          <div className="flex items-center space-x-2">
            <Phone className="h-3 w-3" />
            <span>{supplier.phone}</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-3 w-3" />
            <span>{supplier.address}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 flex space-x-2">
        <Link to={`/chat?supplier=${supplier.id}`} className="flex-1">
          <Button variant="outline" className="w-full">
            <MessageCircle className="h-4 w-4 mr-2" />
            {t("header.chat")}
          </Button>
        </Link>
        <Link to={`/browse?supplier=${supplier.id}`} className="flex-1">
          <Button variant="warm" className="w-full">
            {t("supplier.viewProfile")}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};