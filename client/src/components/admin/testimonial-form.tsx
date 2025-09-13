import { Form, Input, Select, Switch, Button } from 'antd';
import { type Testimonial, type InsertTestimonial, type Course } from "@shared/schema";

const { TextArea } = Input;
const { Option } = Select;

interface TestimonialFormProps {
  testimonial?: Testimonial;
  courses: Course[];
  onSubmit: (data: InsertTestimonial) => void;
  loading?: boolean;
}

export default function TestimonialForm({ testimonial, courses, onSubmit, loading }: TestimonialFormProps) {
  const [form] = Form.useForm();

  const initialValues = testimonial || {
    isActive: true,
    rating: 5,
  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={onSubmit}
      data-testid="testimonial-form"
    >
      <div className="grid grid-cols-2 gap-4">
        <Form.Item
          name="studentName"
          label="Student Name"
          rules={[{ required: true, message: 'Please enter student name' }]}
        >
          <Input data-testid="testimonial-student-name-input" />
        </Form.Item>

        <Form.Item
          name="studentInitials"
          label="Initials"
          rules={[{ required: true, message: 'Please enter initials' }]}
        >
          <Input maxLength={3} data-testid="testimonial-student-initials-input" />
        </Form.Item>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Form.Item
          name="jobTitle"
          label="Job Title"
          rules={[{ required: true, message: 'Please enter job title' }]}
        >
          <Input data-testid="testimonial-job-title-input" />
        </Form.Item>

        <Form.Item
          name="company"
          label="Company"
          rules={[{ required: true, message: 'Please enter company' }]}
        >
          <Input data-testid="testimonial-company-input" />
        </Form.Item>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Form.Item
          name="courseTitle"
          label="Course Title"
          rules={[{ required: true, message: 'Please select course' }]}
        >
          <Select placeholder="Select a course" data-testid="testimonial-course-select">
            {courses.map(course => (
              <Option key={course.id} value={course.title}>{course.title}</Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="rating"
          label="Rating"
          rules={[{ required: true, message: 'Please select rating' }]}
        >
          <Select placeholder="Select rating" data-testid="testimonial-rating-select">
            {[1, 2, 3, 4, 5].map(num => (
              <Option key={num} value={num}>{num} Star{num > 1 ? 's' : ''}</Option>
            ))}
          </Select>
        </Form.Item>
      </div>

      <Form.Item
        name="testimonialText"
        label="Testimonial Text"
        rules={[{ required: true, message: 'Please enter testimonial text' }]}
      >
        <TextArea rows={4} data-testid="testimonial-text-input" />
      </Form.Item>

      <Form.Item name="isActive" label="Active" valuePropName="checked">
        <Switch data-testid="testimonial-is-active-switch" />
      </Form.Item>

      <div className="flex justify-end">
        <Button 
          type="primary" 
          htmlType="submit"
          loading={loading}
          data-testid="testimonial-submit-button"
        >
          {testimonial ? 'Update Testimonial' : 'Create Testimonial'}
        </Button>
      </div>
    </Form>
  );
}
