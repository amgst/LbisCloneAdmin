import { useQuery } from "@tanstack/react-query";
import { type Course, type Testimonial, type SiteStats } from "@shared/schema";
import Navbar from "@/components/layout/navbar";
import CourseCard from "@/components/course-card";
import TestimonialCard from "@/components/testimonial-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Presentation, Laptop, Headset } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { toast } = useToast();

  const { data: courses = [], isLoading: coursesLoading } = useQuery<Course[]>({
    queryKey: ['/api/courses'],
  });

  const { data: testimonials = [], isLoading: testimonialsLoading } = useQuery<Testimonial[]>({
    queryKey: ['/api/testimonials'],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<SiteStats>({
    queryKey: ['/api/stats'],
  });

  const featuredCourses = courses.slice(0, 3);

  const handleEnroll = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (course) {
      toast({
        title: "Enrollment Started",
        description: `Redirecting to enrollment form for ${course.title}`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary to-background py-20" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-foreground mb-6" data-testid="hero-title">
            Master Technology with Expert-Led Training
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto" data-testid="hero-description">
            Join 8000+ students who have transformed their careers with our comprehensive certification programs in AWS, DevOps, Cybersecurity, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/courses">
              <Button size="lg" data-testid="hero-browse-courses">
                Browse Courses
              </Button>
            </Link>
            <Button variant="outline" size="lg" data-testid="hero-watch-demo">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {statsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-accent p-8 rounded-lg animate-pulse">
                  <div className="h-12 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="bg-accent p-8 rounded-lg" data-testid="stat-students">
                <div className="text-4xl font-bold text-primary mb-2">
                  {stats?.totalStudents.toLocaleString()}+
                </div>
                <div className="text-muted-foreground">Students Trained</div>
              </div>
              <div className="bg-accent p-8 rounded-lg" data-testid="stat-success-rate">
                <div className="text-4xl font-bold text-primary mb-2">{stats?.successRate}%</div>
                <div className="text-muted-foreground">Success Rate</div>
              </div>
              <div className="bg-accent p-8 rounded-lg" data-testid="stat-support">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <div className="text-muted-foreground">Expert Support</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-20" data-testid="featured-courses-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="featured-courses-title">
              Featured Courses
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="featured-courses-description">
              Master the most in-demand technologies with our comprehensive certification programs.
            </p>
          </div>
          
          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="w-full h-48 bg-muted animate-pulse"></div>
                  <CardContent className="p-6">
                    <div className="h-4 bg-muted rounded mb-3 animate-pulse"></div>
                    <div className="h-6 bg-muted rounded mb-3 animate-pulse"></div>
                    <div className="h-16 bg-muted rounded mb-4 animate-pulse"></div>
                    <div className="h-10 bg-muted rounded animate-pulse"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map((course) => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onEnroll={handleEnroll}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-secondary/50" data-testid="why-choose-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="why-choose-title">
              Why Choose LBIS Tech?
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="why-choose-description">
              We're committed to providing world-class technology education that prepares you for real-world challenges.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="feature-expert-instructors">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Presentation className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Expert Instructors</h3>
              <p className="text-muted-foreground">Learn from industry professionals with years of real-world experience.</p>
            </div>
            
            <div className="text-center" data-testid="feature-hands-on-learning">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Laptop className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Hands-on Learning</h3>
              <p className="text-muted-foreground">Practice with real projects and scenarios you'll encounter in your career.</p>
            </div>
            
            <div className="text-center" data-testid="feature-support">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headset className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">24/7 Support</h3>
              <p className="text-muted-foreground">Get help whenever you need it with our dedicated support team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="testimonials-title">
              What Our Students Say
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="testimonials-description">
              Don't just take our word for it. Here's what our successful graduates have to say.
            </p>
          </div>
          
          {testimonialsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="h-full">
                  <CardContent className="p-6">
                    <div className="h-4 bg-muted rounded mb-4 animate-pulse"></div>
                    <div className="h-16 bg-muted rounded mb-4 animate-pulse"></div>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-muted rounded-full mr-3 animate-pulse"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-muted rounded mb-1 animate-pulse"></div>
                        <div className="h-3 bg-muted rounded animate-pulse"></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4" data-testid="cta-title">
            Ready to Transform Your Career?
          </h2>
          <p className="text-primary-foreground/90 text-lg mb-8" data-testid="cta-description">
            Join thousands of students who have accelerated their tech careers with LBIS Tech's professional certification programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button variant="secondary" size="lg" data-testid="cta-get-started">
                Get Started Today
              </Button>
            </Link>
            <Link href="/courses">
              <Button variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" data-testid="cta-browse-courses">
                Browse Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
