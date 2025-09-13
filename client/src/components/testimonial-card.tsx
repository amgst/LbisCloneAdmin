import { type Testimonial } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="h-full" data-testid={`testimonial-card-${testimonial.id}`}>
      <CardContent className="p-6">
        <div className="flex items-center mb-4" data-testid={`testimonial-rating-${testimonial.id}`}>
          <div className="flex text-yellow-400">
            {Array.from({ length: testimonial.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
        </div>
        
        <p className="text-muted-foreground mb-4 italic" data-testid={`testimonial-text-${testimonial.id}`}>
          "{testimonial.testimonialText}"
        </p>
        
        <div className="flex items-center">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3" data-testid={`testimonial-avatar-${testimonial.id}`}>
            <span className="text-primary font-bold">{testimonial.studentInitials}</span>
          </div>
          <div>
            <div className="font-semibold" data-testid={`testimonial-name-${testimonial.id}`}>
              {testimonial.studentName}
            </div>
            <div className="text-sm text-muted-foreground" data-testid={`testimonial-job-${testimonial.id}`}>
              {testimonial.jobTitle}, {testimonial.company}
            </div>
            <div className="text-xs text-muted-foreground" data-testid={`testimonial-course-${testimonial.id}`}>
              Course: {testimonial.courseTitle}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
