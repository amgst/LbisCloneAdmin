import { 
  type Course, 
  type InsertCourse,
  type Testimonial,
  type InsertTestimonial,
  type SiteStats,
  type InsertSiteStats,
  type Enrollment,
  type InsertEnrollment,
  type ContactMessage,
  type InsertContactMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Courses
  getCourses(): Promise<Course[]>;
  getCourse(id: string): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  updateCourse(id: string, course: Partial<InsertCourse>): Promise<Course | undefined>;
  deleteCourse(id: string): Promise<boolean>;

  // Testimonials
  getTestimonials(): Promise<Testimonial[]>;
  getTestimonial(id: string): Promise<Testimonial | undefined>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  updateTestimonial(id: string, testimonial: Partial<InsertTestimonial>): Promise<Testimonial | undefined>;
  deleteTestimonial(id: string): Promise<boolean>;

  // Site Stats
  getSiteStats(): Promise<SiteStats | undefined>;
  updateSiteStats(stats: InsertSiteStats): Promise<SiteStats>;

  // Enrollments
  createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment>;
  getEnrollmentsByCourse(courseId: string): Promise<Enrollment[]>;

  // Contact Messages
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
}

export class MemStorage implements IStorage {
  private courses: Map<string, Course>;
  private testimonials: Map<string, Testimonial>;
  private siteStats: SiteStats | undefined;
  private enrollments: Map<string, Enrollment>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.courses = new Map();
    this.testimonials = new Map();
    this.enrollments = new Map();
    this.contactMessages = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Initialize courses
    const awsCourse: Course = {
      id: randomUUID(),
      title: "AWS 3 in 1 (All Associate Certifications)",
      description: "Master all three AWS Associate certifications - Solutions Architect, Developer, and SysOps Administrator in one comprehensive program with hands-on labs and real-world projects.",
      duration: "12-16 weeks",
      originalPrice: 60000,
      discountedPrice: 48000,
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      curriculum: [
        "Complete AWS Cloud Fundamentals & Core Services",
        "AWS Solutions Architect Associate Certification Prep",
        "AWS Developer Associate Certification Prep",
        "AWS SysOps Administrator Associate Certification Prep",
        "Hands-on Labs and Real-world Projects"
      ],
      isActive: true,
      isFree: false,
      enrolledStudents: 324,
      createdAt: new Date(),
    };

    const devOpsCourse: Course = {
      id: randomUUID(),
      title: "DevOps Zero to Hero",
      description: "Complete DevOps transformation journey from basics to advanced practices including CI/CD, containerization, orchestration, and cloud automation with industry best practices.",
      duration: "16-20 weeks",
      originalPrice: 75000,
      discountedPrice: 60000,
      imageUrl: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      curriculum: [
        "DevOps Culture & Methodology Fundamentals",
        "Version Control with Git & Advanced Workflows",
        "CI/CD Pipeline Implementation with Jenkins",
        "Docker Containerization and Orchestration",
        "Kubernetes Container Management"
      ],
      isActive: true,
      isFree: false,
      enrolledStudents: 198,
      createdAt: new Date(),
    };

    const cyberSecurityCourse: Course = {
      id: randomUUID(),
      title: "Cyber Security Zero to Hero",
      description: "Comprehensive cybersecurity training covering ethical hacking, penetration testing, security operations, and incident response to become a certified cybersecurity professional.",
      duration: "14-18 weeks",
      originalPrice: 120000,
      discountedPrice: 100000,
      imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      curriculum: [
        "Cybersecurity Fundamentals & Risk Assessment",
        "Ethical Hacking & Penetration Testing",
        "Network Security & Vulnerability Assessment",
        "Security Operations and Incident Response",
        "Compliance and Security Frameworks"
      ],
      isActive: true,
      isFree: false,
      enrolledStudents: 156,
      createdAt: new Date(),
    };

    const azureCourse: Course = {
      id: randomUUID(),
      title: "Microsoft Azure Fundamentals (AZ-900)",
      description: "Start your cloud journey with Microsoft Azure fundamentals covering core services, pricing, and support with hands-on labs and certification preparation.",
      duration: "6-8 weeks",
      originalPrice: 50000,
      discountedPrice: 40000,
      imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      curriculum: [
        "Azure Cloud Concepts and Services",
        "Azure Core Solutions and Management Tools",
        "Azure Security, Privacy, and Compliance",
        "Azure Pricing and Support"
      ],
      isActive: true,
      isFree: false,
      enrolledStudents: 89,
      createdAt: new Date(),
    };

    const dockerCourse: Course = {
      id: randomUUID(),
      title: "Docker Containerization Mastery",
      description: "Master containerization with Docker from basics to advanced concepts including image creation, networking, orchestration, and production deployment strategies.",
      duration: "6-8 weeks",
      originalPrice: 10500,
      discountedPrice: 8750,
      imageUrl: "https://images.unsplash.com/photo-1605745341112-85968b19335b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      curriculum: [
        "Docker Architecture and Components",
        "Container Lifecycle Management",
        "Docker Image Creation and Optimization",
        "Docker Networking and Storage",
        "Production Deployment Strategies"
      ],
      isActive: true,
      isFree: false,
      enrolledStudents: 67,
      createdAt: new Date(),
    };

    const voipCourse: Course = {
      id: randomUUID(),
      title: "Open Source VoIP Training",
      description: "Comprehensive training on Open Source VoIP technologies and implementation. Learn to build and manage VoIP systems using open-source solutions.",
      duration: "Self-paced",
      originalPrice: 0,
      discountedPrice: 0,
      imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      curriculum: [
        "VoIP fundamentals and protocols",
        "Open source VoIP solutions overview",
        "Asterisk PBX configuration and management",
        "SIP protocol implementation",
        "VoIP troubleshooting and optimization"
      ],
      isActive: true,
      isFree: true,
      enrolledStudents: 145,
      createdAt: new Date(),
    };

    [awsCourse, devOpsCourse, cyberSecurityCourse, azureCourse, dockerCourse, voipCourse].forEach(course => {
      this.courses.set(course.id, course);
    });

    // Initialize testimonials
    const testimonial1: Testimonial = {
      id: randomUUID(),
      studentName: "Muhammad Hassan",
      studentInitials: "MH",
      jobTitle: "DevOps Engineer",
      company: "Systems Limited",
      courseTitle: "DevOps Zero to Hero",
      testimonialText: "LbisTech's DevOps training transformed my career completely. The hands-on approach and expert guidance from Usman Ahmad helped me land my dream job. The 24/7 community support was invaluable.",
      rating: 5,
      isActive: true,
      createdAt: new Date(),
    };

    const testimonial2: Testimonial = {
      id: randomUUID(),
      studentName: "Ayesha Khan",
      studentInitials: "AK",
      jobTitle: "AWS Solutions Architect",
      company: "TechLogix",
      courseTitle: "AWS 3 in 1",
      testimonialText: "Uzair Azmat's AWS training was exceptional. The practical labs and real-world scenarios prepared me perfectly for the certification and my current role. Highly recommend LbisTech!",
      rating: 5,
      isActive: true,
      createdAt: new Date(),
    };

    const testimonial3: Testimonial = {
      id: randomUUID(),
      studentName: "Ahmed Ali",
      studentInitials: "AA",
      jobTitle: "Cloud Engineer",
      company: "NetSol Technologies",
      courseTitle: "Azure Fundamentals",
      testimonialText: "The Azure training with Syed Asad Raza was comprehensive and practical. I passed both AZ-900 and AZ-104 on my first attempt. The lifetime access to resources is a great bonus.",
      rating: 5,
      isActive: true,
      createdAt: new Date(),
    };

    [testimonial1, testimonial2, testimonial3].forEach(testimonial => {
      this.testimonials.set(testimonial.id, testimonial);
    });

    // Initialize site stats
    this.siteStats = {
      id: randomUUID(),
      totalStudents: 8247,
      successRate: 98,
      activeCourses: 6,
      revenue: 2400000,
      updatedAt: new Date(),
    };
  }

  async getCourses(): Promise<Course[]> {
    return Array.from(this.courses.values()).filter(course => course.isActive);
  }

  async getCourse(id: string): Promise<Course | undefined> {
    return this.courses.get(id);
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const id = randomUUID();
    const course: Course = {
      ...insertCourse,
      id,
      isActive: insertCourse.isActive ?? true,
      isFree: insertCourse.isFree ?? false,
      enrolledStudents: insertCourse.enrolledStudents ?? 0,
      createdAt: new Date(),
    };
    this.courses.set(id, course);
    return course;
  }

  async updateCourse(id: string, updateData: Partial<InsertCourse>): Promise<Course | undefined> {
    const existingCourse = this.courses.get(id);
    if (!existingCourse) return undefined;

    const updatedCourse: Course = {
      ...existingCourse,
      ...updateData,
    };
    this.courses.set(id, updatedCourse);
    return updatedCourse;
  }

  async deleteCourse(id: string): Promise<boolean> {
    return this.courses.delete(id);
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values()).filter(testimonial => testimonial.isActive);
  }

  async getTestimonial(id: string): Promise<Testimonial | undefined> {
    return this.testimonials.get(id);
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = {
      ...insertTestimonial,
      id,
      isActive: insertTestimonial.isActive ?? true,
      createdAt: new Date(),
    };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  async updateTestimonial(id: string, updateData: Partial<InsertTestimonial>): Promise<Testimonial | undefined> {
    const existingTestimonial = this.testimonials.get(id);
    if (!existingTestimonial) return undefined;

    const updatedTestimonial: Testimonial = {
      ...existingTestimonial,
      ...updateData,
    };
    this.testimonials.set(id, updatedTestimonial);
    return updatedTestimonial;
  }

  async deleteTestimonial(id: string): Promise<boolean> {
    return this.testimonials.delete(id);
  }

  async getSiteStats(): Promise<SiteStats | undefined> {
    return this.siteStats;
  }

  async updateSiteStats(stats: InsertSiteStats): Promise<SiteStats> {
    this.siteStats = {
      id: this.siteStats?.id || randomUUID(),
      ...stats,
      updatedAt: new Date(),
    };
    return this.siteStats;
  }

  async createEnrollment(insertEnrollment: InsertEnrollment): Promise<Enrollment> {
    const id = randomUUID();
    const enrollment: Enrollment = {
      ...insertEnrollment,
      id,
      enrollmentDate: new Date(),
    };
    this.enrollments.set(id, enrollment);
    
    // Update course enrollment count
    const course = this.courses.get(insertEnrollment.courseId);
    if (course) {
      course.enrolledStudents = (course.enrolledStudents ?? 0) + 1;
      this.courses.set(course.id, course);
    }
    
    return enrollment;
  }

  async getEnrollmentsByCourse(courseId: string): Promise<Enrollment[]> {
    return Array.from(this.enrollments.values()).filter(enrollment => enrollment.courseId === courseId);
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      courseInterest: insertMessage.courseInterest ?? null,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values());
  }
}

export const storage = new MemStorage();
