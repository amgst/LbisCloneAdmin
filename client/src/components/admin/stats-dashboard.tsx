import { Card, Statistic, Row, Col } from 'antd';
import { 
  UserOutlined, 
  BookOutlined, 
  DollarOutlined, 
  TrophyOutlined 
} from '@ant-design/icons';
import { type SiteStats, type Course } from "@shared/schema";

interface StatsDashboardProps {
  stats?: SiteStats;
  courses: Course[];
  loading?: boolean;
}

export default function StatsDashboard({ stats, courses, loading }: StatsDashboardProps) {
  const activeCourses = courses.filter(course => course.isActive).length;
  const totalRevenue = stats?.revenue || 0;

  return (
    <Row gutter={[16, 16]} data-testid="stats-dashboard">
      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="Total Students"
            value={stats?.totalStudents || 0}
            prefix={<UserOutlined />}
            loading={loading}
            data-testid="stat-total-students"
          />
        </Card>
      </Col>
      
      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="Active Courses"
            value={activeCourses}
            prefix={<BookOutlined />}
            loading={loading}
            data-testid="stat-active-courses"
          />
        </Card>
      </Col>
      
      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="Revenue"
            value={totalRevenue}
            prefix="PKR "
            loading={loading}
            data-testid="stat-revenue"
          />
        </Card>
      </Col>
      
      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="Success Rate"
            value={stats?.successRate || 0}
            suffix="%"
            prefix={<TrophyOutlined />}
            loading={loading}
            data-testid="stat-success-rate"
          />
        </Card>
      </Col>
    </Row>
  );
}
