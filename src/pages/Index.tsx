import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Sparkles, Heart, Target, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-skincare.jpg";
import Navbar from "@/components/Navbar";
import ChatBot from "@/components/ChatBot";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  Build Confidence in Your{" "}
                  <span className="bg-gradient-primary bg-clip-text text-transparent">
                    Skincare Journey
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground mt-6 leading-relaxed">
                  Say goodbye to skincare overwhelm. Get personalized routines, track your progress, 
                  and make informed choices with our AI-powered guidance.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-primary hover:scale-105 transition-smooth shadow-soft"
                  asChild
                >
                  <Link to="/quiz">
                    <Sparkles className="mr-2 h-5 w-5" />
                    Start Your Routine
                  </Link>
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  className="hover:bg-secondary transition-smooth"
                  asChild
                >
                  <Link to="/products">
                    Explore Products
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-secondary rounded-3xl blur-3xl opacity-30"></div>
              <img
                src={heroImage}
                alt="Beautiful skincare products in soft pastel colors"
                className="relative z-10 w-full h-auto rounded-3xl shadow-card"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose SkinConfidence?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We combine personalized recommendations with progress tracking to help you 
              build lasting confidence in your skincare choices.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-soft transition-smooth">
              <div className="p-3 bg-gradient-primary rounded-xl w-fit mb-6">
                <Heart className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Personalized Guidance
              </h3>
              <p className="text-muted-foreground">
                Take our skin quiz to get customized routine recommendations based on 
                your unique skin type, concerns, and goals.
              </p>
            </Card>

            <Card className="p-8 hover:shadow-soft transition-smooth">
              <div className="p-3 bg-gradient-secondary rounded-xl w-fit mb-6">
                <Target className="h-6 w-6 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Smart Tracking
              </h3>
              <p className="text-muted-foreground">
                Monitor your skincare journey with our intuitive progress tracker. 
                Log daily routines and track skin improvements over time.
              </p>
            </Card>

            <Card className="p-8 hover:shadow-soft transition-smooth">
              <div className="p-3 bg-gradient-primary rounded-xl w-fit mb-6">
                <TrendingUp className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                AI Assistant
              </h3>
              <p className="text-muted-foreground">
                Get instant answers to your skincare questions from our intelligent 
                assistant, available 24/7 to support your journey.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Ready to Transform Your Skincare Routine?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of users who have already built confidence in their skincare journey.
            </p>
            <Button
              size="lg"
              className="bg-gradient-hero hover:scale-105 transition-smooth shadow-soft"
              asChild
            >
              <Link to="/quiz">
                <Sparkles className="mr-2 h-5 w-5" />
                Get Started Today
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <ChatBot />
    </div>
  );
};

export default Index;