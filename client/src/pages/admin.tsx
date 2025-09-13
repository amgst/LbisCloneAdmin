import { useState } from "react";
import { Layout, Menu, Card, Statistic, Table, Button, Modal, Form, Input, InputNumber, Switch, Space, Popconfirm, Upload, Select, message } from 'antd';
import { 
  DashboardOutlined, 
  BookOutlined, 
  CommentOutlined, 
  SettingOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UploadOutlined
} from '@ant-design/icons';
import { useQuery, useMutation } from "@tanstack/react-query";
import { type Course, type Testimonial, type SiteStats, type InsertCourse, type InsertTestimonial } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Navbar from "@/components/layout/navbar";

const { Sider, Content } = Layout;
const { TextArea } = Input;
const { Option } = Select;

type MenuItem = {
  key: string;
  icon: React.ReactNode;
  label: string;
};

const menuItems: MenuItem[] = [
  {
    key: 'dashboard',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
  },
  {
    key: 'courses',
    icon: <BookOutlined />,
    label: 'Courses',
  },
  {
    key: 'testimonials',
    icon: <CommentOutlined />,
    label: 'Testimonials',
  },
  {
    key: 'settings',
    icon: <SettingOutlined />,
    label: 'Settings',
  },
];

export default function Admin() {
  const [selectedMenu, setSelectedMenu] = useState('dashboard');
  const [courseModalVisible, setCourseModalVisible] = useState(false);
  const [testimonialModalVisible, setTestimonialModalVisible] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [courseForm] = Form.useForm();
  const [testimonialForm] = Form.useForm();

  // Queries
  const { data: courses = [], isLoading: coursesLoading } = useQuery<Course[]>({
    queryKey: ['/api/courses'],
  });

  const { data: testimonials = [], isLoading: testimonialsLoading } = useQuery<Testimonial[]>({
    queryKey: ['/api/testimonials'],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<SiteStats>({
    queryKey: ['/api/stats'],
  });

  // Mutations
  const createCourseMutation = useMutation({
    mutationFn: async (data: InsertCourse) => {
      const response = await apiRequest("POST", "/api/courses", data);
      return response.json();
    },
    onSuccess: () => {
      message.success('Course created successfully');
      queryClient.invalidateQueries({ queryKey: ['/api/courses'] });
      setCourseModalVisible(false);
      courseForm.resetFields();
    },
    onError: () => {
      message.error('Failed to create course');
    },
  });

  const updateCourseMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertCourse> }) => {
      const response = await apiRequest("PUT", `/api/courses/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      message.success('Course updated successfully');
      queryClient.invalidateQueries({ queryKey: ['/api/courses'] });
      setCourseModalVisible(false);
      setEditingCourse(null);
      courseForm.resetFields();
    },
    onError: () => {
      message.error('Failed to update course');
    },
  });

  const deleteCourseMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/courses/${id}`);
    },
    onSuccess: () => {
      message.success('Course deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['/api/courses'] });
    },
    onError: () => {
      message.error('Failed to delete course');
    },
  });

  const createTestimonialMutation = useMutation({
    mutationFn: async (data: InsertTestimonial) => {
      const response = await apiRequest("POST", "/api/testimonials", data);
      return response.json();
    },
    onSuccess: () => {
      message.success('Testimonial created successfully');
      queryClient.invalidateQueries({ queryKey: ['/api/testimonials'] });
      setTestimonialModalVisible(false);
      testimonialForm.resetFields();
    },
    onError: () => {
      message.error('Failed to create testimonial');
    },
  });

  const updateTestimonialMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertTestimonial> }) => {
      const response = await apiRequest("PUT", `/api/testimonials/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      message.success('Testimonial updated successfully');
      queryClient.invalidateQueries({ queryKey: ['/api/testimonials'] });
      setTestimonialModalVisible(false);
      setEditingTestimonial(null);
      testimonialForm.resetFields();
    },
    onError: () => {
      message.error('Failed to update testimonial');
    },
  });

  const deleteTestimonialMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/testimonials/${id}`);
    },
    onSuccess: () => {
      message.success('Testimonial deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['/api/testimonials'] });
    },
    onError: () => {
      message.error('Failed to delete testimonial');
    },
  });

  // Handlers
  const handleCreateCourse = () => {
    setEditingCourse(null);
    courseForm.resetFields();
    setCourseModalVisible(true);
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course);
    courseForm.setFieldsValue({
      ...course,
      curriculum: course.curriculum.join('\n'),
    });
    setCourseModalVisible(true);
  };

  const handleCourseSubmit = async (values: any) => {
    const courseData = {
      ...values,
      curriculum: values.curriculum.split('\n').filter((item: string) => item.trim()),
    };

    if (editingCourse) {
      updateCourseMutation.mutate({ id: editingCourse.id, data: courseData });
    } else {
      createCourseMutation.mutate(courseData);
    }
  };

  const handleCreateTestimonial = () => {
    setEditingTestimonial(null);
    testimonialForm.resetFields();
    setTestimonialModalVisible(true);
  };

  const handleEditTestimonial = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial);
    testimonialForm.setFieldsValue(testimonial);
    setTestimonialModalVisible(true);
  };

  const handleTestimonialSubmit = async (values: any) => {
    if (editingTestimonial) {
      updateTestimonialMutation.mutate({ id: editingTestimonial.id, data: values });
    } else {
      createTestimonialMutation.mutate(values);
    }
  };

  // Table columns
  const courseColumns = [
    {
      title: 'Course Name',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: Course) => (
        <div>
          <div className="font-medium">{text}</div>
          <div className="text-sm text-gray-500">{record.duration}</div>
        </div>
      ),
    },
    {
      title: 'Price',
      key: 'price',
      render: (record: Course) => (
        <div>
          {record.isFree ? (
            <span className="text-green-600 font-medium">Free</span>
          ) : (
            <div>
              <div className="font-medium">PKR {record.discountedPrice.toLocaleString()}</div>
              {record.originalPrice > record.discountedPrice && (
                <div className="text-sm text-gray-500 line-through">
                  PKR {record.originalPrice.toLocaleString()}
                </div>
              )}
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Enrolled',
      dataIndex: 'enrolledStudents',
      key: 'enrolledStudents',
      render: (students: number) => `${students} students`,
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (isActive: boolean) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {isActive ? 'Active' : 'Inactive'}
        </span>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (record: Course) => (
        <Space>
          <Button 
            type="primary" 
            icon={<EditOutlined />} 
            size="small"
            onClick={() => handleEditCourse(record)}
            data-testid={`edit-course-${record.id}`}
          />
          <Popconfirm
            title="Are you sure you want to delete this course?"
            onConfirm={() => deleteCourseMutation.mutate(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button 
              danger 
              icon={<DeleteOutlined />} 
              size="small"
              data-testid={`delete-course-${record.id}`}
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const testimonialColumns = [
    {
      title: 'Student',
      key: 'student',
      render: (record: Testimonial) => (
        <div className="flex items-center">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
            <span className="text-blue-600 font-bold text-sm">{record.studentInitials}</span>
          </div>
          <div>
            <div className="font-medium">{record.studentName}</div>
            <div className="text-sm text-gray-500">{record.jobTitle}</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Company',
      dataIndex: 'company',
      key: 'company',
    },
    {
      title: 'Course',
      dataIndex: 'courseTitle',
      key: 'courseTitle',
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      key: 'rating',
      render: (rating: number) => `${rating}/5 ⭐`,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (record: Testimonial) => (
        <Space>
          <Button 
            type="primary" 
            icon={<EditOutlined />} 
            size="small"
            onClick={() => handleEditTestimonial(record)}
            data-testid={`edit-testimonial-${record.id}`}
          />
          <Popconfirm
            title="Are you sure you want to delete this testimonial?"
            onConfirm={() => deleteTestimonialMutation.mutate(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button 
              danger 
              icon={<DeleteOutlined />} 
              size="small"
              data-testid={`delete-testimonial-${record.id}`}
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const renderContent = () => {
    switch (selectedMenu) {
      case 'dashboard':
        return (
          <div data-testid="admin-dashboard">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card>
                <Statistic
                  title="Total Students"
                  value={stats?.totalStudents || 0}
                  loading={statsLoading}
                  data-testid="stat-total-students"
                />
              </Card>
              <Card>
                <Statistic
                  title="Active Courses"
                  value={courses.filter(c => c.isActive).length}
                  loading={coursesLoading}
                  data-testid="stat-active-courses"
                />
              </Card>
              <Card>
                <Statistic
                  title="Revenue"
                  value={stats?.revenue || 0}
                  prefix="PKR "
                  loading={statsLoading}
                  data-testid="stat-revenue"
                />
              </Card>
              <Card>
                <Statistic
                  title="Success Rate"
                  value={stats?.successRate || 0}
                  suffix="%"
                  loading={statsLoading}
                  data-testid="stat-success-rate"
                />
              </Card>
            </div>
            
            <Card title="Recent Activity" data-testid="recent-activity-card">
              <p>Welcome to the LBIS Tech Admin Dashboard. Use the sidebar to manage courses, testimonials, and settings.</p>
            </Card>
          </div>
        );

      case 'courses':
        return (
          <div data-testid="admin-courses">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Course Management</h2>
              <Button 
                type="primary" 
                icon={<PlusOutlined />}
                onClick={handleCreateCourse}
                data-testid="button-add-course"
              >
                Add New Course
              </Button>
            </div>
            
            <Card>
              <Table
                columns={courseColumns}
                dataSource={courses}
                rowKey="id"
                loading={coursesLoading}
                data-testid="courses-table"
              />
            </Card>
          </div>
        );

      case 'testimonials':
        return (
          <div data-testid="admin-testimonials">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Testimonial Management</h2>
              <Button 
                type="primary" 
                icon={<PlusOutlined />}
                onClick={handleCreateTestimonial}
                data-testid="button-add-testimonial"
              >
                Add New Testimonial
              </Button>
            </div>
            
            <Card>
              <Table
                columns={testimonialColumns}
                dataSource={testimonials}
                rowKey="id"
                loading={testimonialsLoading}
                data-testid="testimonials-table"
              />
            </Card>
          </div>
        );

      case 'settings':
        return (
          <div data-testid="admin-settings">
            <Card title="Settings">
              <p>Site settings and configuration options will be available here.</p>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <Layout style={{ minHeight: 'calc(100vh - 64px)' }}>
        <Sider width={250} theme="light" className="border-r">
          <Menu
            mode="inline"
            selectedKeys={[selectedMenu]}
            onSelect={({ key }) => setSelectedMenu(key)}
            style={{ height: '100%', borderRight: 0 }}
            items={menuItems}
            data-testid="admin-sidebar-menu"
          />
        </Sider>
        
        <Layout>
          <Content className="p-6">
            {renderContent()}
          </Content>
        </Layout>
      </Layout>

      {/* Course Modal */}
      <Modal
        title={editingCourse ? 'Edit Course' : 'Add New Course'}
        open={courseModalVisible}
        onCancel={() => {
          setCourseModalVisible(false);
          setEditingCourse(null);
          courseForm.resetFields();
        }}
        footer={null}
        width={800}
        data-testid="course-modal"
      >
        <Form
          form={courseForm}
          layout="vertical"
          onFinish={handleCourseSubmit}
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
              initialValue={0}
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
            <Form.Item name="isActive" label="Active" valuePropName="checked" initialValue={true}>
              <Switch data-testid="course-is-active-switch" />
            </Form.Item>

            <Form.Item name="isFree" label="Free Course" valuePropName="checked" initialValue={false}>
              <Switch data-testid="course-is-free-switch" />
            </Form.Item>
          </div>

          <div className="flex justify-end gap-2">
            <Button onClick={() => setCourseModalVisible(false)} data-testid="course-cancel-button">
              Cancel
            </Button>
            <Button 
              type="primary" 
              htmlType="submit"
              loading={createCourseMutation.isPending || updateCourseMutation.isPending}
              data-testid="course-submit-button"
            >
              {editingCourse ? 'Update Course' : 'Create Course'}
            </Button>
          </div>
        </Form>
      </Modal>

      {/* Testimonial Modal */}
      <Modal
        title={editingTestimonial ? 'Edit Testimonial' : 'Add New Testimonial'}
        open={testimonialModalVisible}
        onCancel={() => {
          setTestimonialModalVisible(false);
          setEditingTestimonial(null);
          testimonialForm.resetFields();
        }}
        footer={null}
        width={600}
        data-testid="testimonial-modal"
      >
        <Form
          form={testimonialForm}
          layout="vertical"
          onFinish={handleTestimonialSubmit}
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

          <Form.Item name="isActive" label="Active" valuePropName="checked" initialValue={true}>
            <Switch data-testid="testimonial-is-active-switch" />
          </Form.Item>

          <div className="flex justify-end gap-2">
            <Button onClick={() => setTestimonialModalVisible(false)} data-testid="testimonial-cancel-button">
              Cancel
            </Button>
            <Button 
              type="primary" 
              htmlType="submit"
              loading={createTestimonialMutation.isPending || updateTestimonialMutation.isPending}
              data-testid="testimonial-submit-button"
            >
              {editingTestimonial ? 'Update Testimonial' : 'Create Testimonial'}
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}
