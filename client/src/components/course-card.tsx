import { type Course } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface CourseCardProps {
  course: Course;
  onEnroll?: (courseId: string) => void;
}

export default function CourseCard({ course, onEnroll }: CourseCardProps) {
  const hasDiscount = course.originalPrice > course.discountedPrice;
  const discountPercentage = hasDiscount 
    ? Math.round(((course.originalPrice - course.discountedPrice) / course.originalPrice) * 100)
    : 0;

  return (
    <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow" data-testid={`course-card-${course.id}`}>
      <img 
        src={course.imageUrl} 
        alt={course.title}
        className="w-full h-48 object-cover"
        data-testid={`course-image-${course.id}`}
      />
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium" data-testid={`course-duration-${course.id}`}>
            {course.duration}
          </span>
          <div className="text-right">
            {hasDiscount && (
              <div className="text-sm text-muted-foreground line-through" data-testid={`course-original-price-${course.id}`}>
                PKR {course.originalPrice.toLocaleString()}
              </div>
            )}
            <div className={`text-xl font-bold ${course.isFree ? 'text-green-600' : 'text-foreground'}`} data-testid={`course-price-${course.id}`}>
              {course.isFree ? 'Free' : `PKR ${course.discountedPrice.toLocaleString()}`}
            </div>
            {hasDiscount && (
              <div className="text-xs text-green-600" data-testid={`course-discount-${course.id}`}>
                {discountPercentage}% OFF
              </div>
            )}
          </div>
        </div>
        
        <h3 className="text-xl font-semibold mb-3" data-testid={`course-title-${course.id}`}>
          {course.title}
        </h3>
        
        <p className="text-muted-foreground text-sm mb-4" data-testid={`course-description-${course.id}`}>
          {course.description}
        </p>
        
        {course.curriculum.length > 0 && (
          <div className="mb-4">
            <h4 className="font-medium mb-2" data-testid={`course-curriculum-title-${course.id}`}>What you'll learn:</h4>
            <ul className="text-sm text-muted-foreground space-y-1" data-testid={`course-curriculum-${course.id}`}>
              {course.curriculum.slice(0, 3).map((item, index) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>
          </div>
        )}
        
        <div className="flex gap-2">
          <Button 
            onClick={() => onEnroll?.(course.id)}
            className={`flex-1 ${course.isFree ? 'bg-green-600 hover:bg-green-700' : ''}`}
            data-testid={`course-enroll-${course.id}`}
          >
            {course.isFree ? 'Enroll Free' : 'Enroll Now'}
          </Button>
          <Button 
            variant="outline" 
            className="px-4"
            data-testid={`course-learn-more-${course.id}`}
          >
            Learn More
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
