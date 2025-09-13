import { useState } from "react";
import { Form, Input, InputNumber, Switch, Button, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { type Course, type InsertCourse } from "@shared/schema";

const { TextArea } = Input;

interface CourseFormProps {
  course?: Course;
  onSubmit: (data: InsertCourse) => void;
  loading?: boolean;
}

export default function CourseForm({ course, onSubmit, loading }: CourseFormProps) {
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    const formData = {
      ...values,
      curriculum: values.curriculum.split('\n').filter((item: string) => item.trim()),
    };
    onSubmit(formData);
  };

  const initialValues = course ? {
    ...course,
    curriculum: course.curriculum.join('\n'),
  } : {
    isActive: true,
    isFree: false,
    enrolledStudents: 0,
  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={handleSubmit}
      data-testid="course-form"
    >
      <Form.Item
        name="title"
        label="Course Title"
        rules={[{ required: true, message: 'Please enter course title' }]}
      >
        <Input data-testid="course-title-input" />
      </Form.Item>

      <Form.Item
        name="description"
        label="Description"
        rules={[{ required: true, message: 'Please enter course description' }]}
      >
        <TextArea rows={3} data-testid="course-description-input" />
      </Form.Item>

      <div className="grid grid-cols-2 gap-4">
        <Form.Item
          name="duration"
          label="Duration"
          rules={[{ required: true, message: 'Please enter duration' }]}
        >
          <Input data-testid="course-duration-input" />
        </Form.Item>

        <Form.Item
          name="originalPrice"
          label="Original Price (PKR)"
          rules={[{ required: true, message: 'Please enter original price' }]}
        >
          <InputNumber min={0} style={{ width: '100%' }} data-testid="course-original-price-input" />
        </Form.Item>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Form.Item
          name="discountedPrice"
          label="Discounted Price (PKR)"
          rules={[{ required: true, message: 'Please enter discounted price' }]}
        >
          <InputNumber min={0} style={{ width: '100%' }} data-testid="course-discounted-price-input" />
        </Form.Item>

        <Form.Item
          name="enrolledStudents"
          label="Enrolled Students"
        >
          <InputNumber min={0} style={{ width: '100%' }} data-testid="course-enrolled-students-input" />
        </Form.Item>
      </div>

      <Form.Item
        name="imageUrl"
        label="Image URL"
        rules={[{ required: true, message: 'Please enter image URL' }]}
      >
        <Input data-testid="course-image-url-input" />
      </Form.Item>

      <Form.Item
        name="curriculum"
        label="Curriculum (one item per line)"
        rules={[{ required: true, message: 'Please enter curriculum' }]}
      >
        <TextArea rows={5} placeholder="Enter each curriculum item on a new line" data-testid="course-curriculum-input" />
      </Form.Item>

      <div className="grid grid-cols-2 gap-4">
        <Form.Item name="isActive" label="Active" valuePropName="checked">
          <Switch data-testid="course-is-active-switch" />
        </Form.Item>

        <Form.Item name="isFree" label="Free Course" valuePropName="checked">
          <Switch data-testid="course-is-free-switch" />
        </Form.Item>
      </div>

      <div className="flex justify-end">
        <Button 
          type="primary" 
          htmlType="submit"
          loading={loading}
          data-testid="course-submit-button"
        >
          {course ? 'Update Course' : 'Create Course'}
        </Button>
      </div>
    </Form>
  );
}
