import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/ProductCard";
import { SupplierCard } from "@/components/SupplierCard";
import { ArrowRight, Users, ShoppingBag, TrendingUp, Shield, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { mockProducts, mockSuppliers } from "@/data/mockData";
import { useLanguage } from "@/contexts/LanguageContext";

const Index = () => {
  const { t } = useLanguage();
  const featuredProducts = mockProducts.slice(0, 3);
  const topSuppliers = mockSuppliers.slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-warm py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
              {t("home.hero.title")} <span className="text-yellow-200">{t("home.hero.trusted")}</span>
            </h1>
            <p className="text-xl mb-8 text-white/90 animate-fade-in">
              {t("home.hero.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Link to="/browse">
                <Button size="hero" variant="secondary" className="text-primary">
                  {t("home.hero.browse")}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="hero" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  {t("home.hero.join")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Users, label: t("home.stats.vendors"), value: "1,200+" },
            { icon: ShoppingBag, label: t("home.stats.suppliers"), value: "350+" },
            { icon: TrendingUp, label: t("home.stats.orders"), value: "5,000+" },
            { icon: Shield, label: t("home.stats.verified"), value: "98%" },
          ].map((stat, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-soft transition-all duration-200">
              <CardContent className="p-0">
                <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{t("home.features.title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("home.features.subtitle")}
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: t("home.features.verified.title"),
              description: t("home.features.verified.desc"),
              color: "text-success",
            },
            {
              icon: Clock,
              title: t("home.features.delivery.title"),
              description: t("home.features.delivery.desc"),
              color: "text-primary",
            },
            {
              icon: MapPin,
              title: t("home.features.local.title"),
              description: t("home.features.local.desc"),
              color: "text-secondary",
            },
          ].map((feature, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-soft transition-all duration-200 hover:scale-105">
              <CardContent className="p-0">
                <feature.icon className={`h-12 w-12 mx-auto mb-4 ${feature.color}`} />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">{t("home.products.title")}</h2>
            <p className="text-muted-foreground">{t("home.products.subtitle")}</p>
          </div>
          <Link to="/browse">
            <Button variant="outline">
              {t("common.viewAll")}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Top Suppliers */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">{t("home.suppliers.title")}</h2>
            <p className="text-muted-foreground">{t("home.suppliers.subtitle")}</p>
          </div>
          <Link to="/browse">
            <Button variant="outline">
              {t("common.viewAllSuppliers")}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {topSuppliers.map((supplier) => (
            <SupplierCard key={supplier.id} supplier={supplier} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">{t("home.cta.title")}</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t("home.cta.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login">
              <Button size="lg" variant="warm">
                {t("home.cta.vendor")}
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline">
                {t("home.cta.supplier")}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;