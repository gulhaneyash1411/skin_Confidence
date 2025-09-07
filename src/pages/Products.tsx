import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShoppingCart, Star, Search, Filter } from "lucide-react";
import Navbar from "@/components/Navbar";
import ChatBot from "@/components/ChatBot";
import { toast } from "@/hooks/use-toast";
import cleanserProduct from "@/assets/cleanser-product.jpg";
import serumProduct from "@/assets/serum-product.jpg";
import moisturizerProduct from "@/assets/moisturizer-product.jpg";
import sunscreenProduct from "@/assets/sunscreen-product.jpg";
import retinolProduct from "@/assets/retinol-product.jpg";
import tonerProduct from "@/assets/toner-product.jpg";
import eyeCreamProduct from "@/assets/eye-cream-product.jpg";
import niacinamideProduct from "@/assets/niacinamide-product.jpg";
import maskProduct from "@/assets/mask-product.jpg";
import scrubProduct from "@/assets/scrub-product.jpg";

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  skinType: string[];
  rating: number;
  reviews: number;
  image: string;
  benefits: string[];
  recommended?: boolean;
  forConcerns?: string[];
}

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSkinType, setSelectedSkinType] = useState("all");
  const [cart, setCart] = useState<{[key: string]: number}>({});
  const [quizResults, setQuizResults] = useState<any>(null);

  useEffect(() => {
    const savedQuizResults = localStorage.getItem('quizResults');
    if (savedQuizResults) {
      setQuizResults(JSON.parse(savedQuizResults));
    }
  }, []);

  const products: Product[] = [
    {
      id: "1",
      name: "Gentle Foaming Cleanser",
      brand: "CeraVe",
      price: 24.99,
      description: "A gentle, non-comedogenic cleanser that removes dirt, oil, and makeup without disrupting the skin barrier.",
      category: "cleanser",
      skinType: ["all", "sensitive", "normal"],
      rating: 4.5,
      reviews: 1247,
      image: cleanserProduct,
      benefits: ["Gentle cleansing", "Maintains skin barrier", "Non-comedogenic"],
      forConcerns: ["redness"]
    },
    {
      id: "2",
      name: "Vitamin C Brightening Serum",
      brand: "The Ordinary",
      price: 18.50,
      originalPrice: 25.00,
      description: "A potent vitamin C serum that brightens skin tone and provides antioxidant protection.",
      category: "serum",
      skinType: ["all", "dull", "aging"],
      rating: 4.3,
      reviews: 2156,
      image: serumProduct,
      benefits: ["Brightens skin", "Antioxidant protection", "Even skin tone"],
      forConcerns: ["dullness", "pigmentation"]
    },
    {
      id: "3",
      name: "Hyaluronic Acid Moisturizer",
      brand: "Neutrogena",
      price: 32.99,
      description: "Lightweight moisturizer with hyaluronic acid that provides 24-hour hydration.",
      category: "moisturizer",
      skinType: ["dry", "normal", "combination"],
      rating: 4.4,
      reviews: 892,
      image: moisturizerProduct,
      benefits: ["24-hour hydration", "Lightweight", "Plumps skin"]
    },
    {
      id: "4",
      name: "Broad Spectrum SPF 50",
      brand: "EltaMD",
      price: 38.00,
      description: "Lightweight, non-greasy sunscreen with zinc oxide for sensitive skin.",
      category: "sunscreen",
      skinType: ["all", "sensitive"],
      rating: 4.6,
      reviews: 734,
      image: sunscreenProduct,
      benefits: ["Broad spectrum protection", "Non-greasy", "Reef safe"]
    },
    {
      id: "5",
      name: "Retinol Renewal Serum",
      brand: "Paula's Choice",
      price: 45.00,
      description: "Gentle retinol serum that improves skin texture and reduces fine lines.",
      category: "serum",
      skinType: ["aging", "normal"],
      rating: 4.2,
      reviews: 1563,
      image: retinolProduct,
      benefits: ["Anti-aging", "Improves texture", "Gentle formula"],
      forConcerns: ["aging", "dullness"]
    },
    {
      id: "6",
      name: "BHA Exfoliating Toner",
      brand: "Paula's Choice",
      price: 29.50,
      description: "2% BHA liquid exfoliant that unclogs pores and smooths skin texture.",
      category: "toner",
      skinType: ["oily", "combination", "acne-prone"],
      rating: 4.7,
      reviews: 3421,
      image: tonerProduct,
      benefits: ["Unclogs pores", "Smooths texture", "Reduces blackheads"],
      forConcerns: ["acne", "pores"]
    },
    {
      id: "7",
      name: "Anti-Aging Eye Cream",
      brand: "Olay",
      price: 28.99,
      originalPrice: 35.99,
      description: "Rich eye cream with peptides and caffeine to reduce fine lines and puffiness.",
      category: "eye-cream",
      skinType: ["all", "aging"],
      rating: 4.3,
      reviews: 987,
      image: eyeCreamProduct,
      benefits: ["Reduces fine lines", "Minimizes puffiness", "Hydrates delicate skin"],
      forConcerns: ["aging"]
    },
    {
      id: "8",
      name: "Niacinamide 10% + Zinc",
      brand: "The Ordinary",
      price: 12.90,
      description: "High-strength vitamin B3 serum that reduces appearance of blemishes and pores.",
      category: "serum",
      skinType: ["oily", "acne-prone", "combination"],
      rating: 4.5,
      reviews: 4521,
      image: niacinamideProduct,
      benefits: ["Reduces blemishes", "Minimizes pores", "Controls oil"],
      forConcerns: ["acne", "pores", "redness"]
    },
    {
      id: "9",
      name: "Hydrating Clay Mask",
      brand: "Fresh",
      price: 22.00,
      description: "Gentle clay mask that purifies without over-drying, perfect for weekly use.",
      category: "mask",
      skinType: ["all", "oily", "combination"],
      rating: 4.1,
      reviews: 765,
      image: maskProduct,
      benefits: ["Deep cleansing", "Hydrating", "Minimizes pores"],
      forConcerns: ["pores", "dullness"]
    },
    {
      id: "10",
      name: "Gentle Exfoliating Scrub",
      brand: "Tatcha",
      price: 34.00,
      description: "Natural rice enzyme scrub that gently removes dead skin cells for a brighter complexion.",
      category: "exfoliant",
      skinType: ["normal", "dry", "combination"],
      rating: 4.4,
      reviews: 1234,
      image: scrubProduct,
      benefits: ["Gentle exfoliation", "Brightens skin", "Natural ingredients"],
      forConcerns: ["dullness", "pigmentation"]
    },
    {
      id: "11",
      name: "Ceramide Repair Cream",
      brand: "SkinCeuticals",
      price: 52.00,
      description: "Rich moisturizer with ceramides and peptides for barrier repair and anti-aging.",
      category: "moisturizer",
      skinType: ["dry", "sensitive", "aging"],
      rating: 4.6,
      reviews: 892,
      image: moisturizerProduct,
      benefits: ["Barrier repair", "Deep hydration", "Anti-aging peptides"],
      forConcerns: ["aging", "redness"]
    },
    {
      id: "12",
      name: "Salicylic Acid Cleanser",
      brand: "CeraVe",
      price: 19.99,
      description: "Foaming cleanser with salicylic acid to unclog pores and prevent breakouts.",
      category: "cleanser",
      skinType: ["oily", "acne-prone", "combination"],
      rating: 4.2,
      reviews: 2341,
      image: cleanserProduct,
      benefits: ["Unclogs pores", "Prevents breakouts", "Deep cleansing"],
      forConcerns: ["acne", "pores"]
    }
  ];

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "cleanser", label: "Cleansers" },
    { value: "toner", label: "Toners" },
    { value: "serum", label: "Serums" },
    { value: "moisturizer", label: "Moisturizers" },
    { value: "sunscreen", label: "Sunscreen" },
    { value: "eye-cream", label: "Eye Care" },
    { value: "mask", label: "Masks" },
    { value: "exfoliant", label: "Exfoliants" }
  ];

  const skinTypes = [
    { value: "all", label: "All Skin Types" },
    { value: "oily", label: "Oily" },
    { value: "dry", label: "Dry" },
    { value: "combination", label: "Combination" },
    { value: "sensitive", label: "Sensitive" },
    { value: "normal", label: "Normal" }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSkinType = selectedSkinType === "all" || product.skinType.includes(selectedSkinType);
    
    return matchesSearch && matchesCategory && matchesSkinType;
  });

  const addToCart = (productId: string) => {
    const currentQuantity = cart[productId] || 0;
    setCart(prev => ({
      ...prev,
      [productId]: currentQuantity + 1
    }));
    toast({
      title: "Added to cart! 🛒",
      description: `Product quantity updated to ${currentQuantity + 1}.`
    });
  };

  const getCartQuantity = (productId: string) => cart[productId] || 0;

  // Smart recommendations based on quiz results
  const getRecommendedProducts = () => {
    if (!quizResults) return filteredProducts.filter(p => p.recommended);
    
    const userSkinType = quizResults.skinType;
    const userConcerns = quizResults.concerns || [];
    
    return filteredProducts.filter(product => {
      // Match skin type
      const skinTypeMatch = product.skinType.includes("all") || product.skinType.includes(userSkinType);
      
      // Match concerns
      const concernMatch = userConcerns.length === 0 || 
        (product.forConcerns && product.forConcerns.some(concern => userConcerns.includes(concern)));
      
      return skinTypeMatch && (concernMatch || product.recommended);
    });
  };

  const recommendedProducts = getRecommendedProducts();
  const otherProducts = filteredProducts.filter(p => !recommendedProducts.includes(p));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Skincare Products
            </h1>
            <p className="text-muted-foreground">
              Discover high-quality products recommended for your skin type
            </p>
          </div>

          {/* Filters */}
          <Card className="p-6 mb-8">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedSkinType} onValueChange={setSelectedSkinType}>
                <SelectTrigger>
                  <SelectValue placeholder="Skin Type" />
                </SelectTrigger>
                <SelectContent>
                  {skinTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Recommended Products */}
          {recommendedProducts.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                ✨ Recommended for You
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    cartQuantity={getCartQuantity(product.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Other Products */}
          {otherProducts.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {recommendedProducts.length > 0 ? "More Products" : "All Products"}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    cartQuantity={getCartQuantity(product.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <Filter className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No products found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your filters or search terms
              </p>
            </div>
          )}
        </div>
      </div>

      <ChatBot />
    </div>
  );
};

interface ProductCardProps {
  product: Product;
  onAddToCart: (id: string) => void;
  cartQuantity: number;
}

const ProductCard = ({ product, onAddToCart, cartQuantity }: ProductCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-soft transition-smooth">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        {product.recommended && (
          <Badge className="absolute top-3 left-3 bg-gradient-primary">
            ✨ Recommended
          </Badge>
        )}
        {cartQuantity > 0 && (
          <Badge className="absolute top-3 right-3 bg-green-500">
            {cartQuantity} in cart
          </Badge>
        )}
        {product.originalPrice && (
          <Badge variant="destructive" className="absolute top-3 right-3">
            Sale
          </Badge>
        )}
      </div>
      
      <div className="p-6">
        <div className="mb-3">
          <h3 className="font-semibold text-foreground text-lg mb-1">
            {product.name}
          </h3>
          <p className="text-muted-foreground text-sm">{product.brand}</p>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{product.rating}</span>
          </div>
          <span className="text-muted-foreground text-sm">
            ({product.reviews} reviews)
          </span>
        </div>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-1 mb-4">
          {product.benefits.slice(0, 2).map((benefit, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {benefit}
            </Badge>
          ))}
          {product.benefits.length > 2 && (
            <Badge variant="secondary" className="text-xs">
              +{product.benefits.length - 2} more
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-foreground">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-muted-foreground line-through text-sm">
                ${product.originalPrice}
              </span>
            )}
          </div>
          
          <Button
            onClick={() => onAddToCart(product.id)}
            size="sm"
            className="bg-gradient-primary hover:scale-105 transition-smooth"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            {cartQuantity > 0 ? `Add Another (${cartQuantity})` : "Add to Cart"}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default Products;
