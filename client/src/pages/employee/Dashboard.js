import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import {
  Clock,
  Calendar,
  DollarSign,
  User,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/layout/Layout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const DashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const WelcomeSection = styled.div`
  margin-bottom: 1rem;
`;

const WelcomeTitle = styled.h1`
  font-size: 2rem;
  font-weight: bold;
  color: #111827;
  margin: 0 0 0.5rem 0;
`;

const WelcomeSubtitle = styled.p`
  color: #6b7280;
  font-size: 1rem;
  margin: 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled(Card)`
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const StatIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 0.5rem;
  background: ${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const StatContent = styled.div`
  flex: 1;
`;

const StatValue = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #111827;
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const QuickActionsCard = styled(Card)`
  padding: 1.5rem;
`;

const QuickActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 1rem;
`;

const QuickActionButton = styled(Button)`
  height: 80px;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.875rem;
`;

const RecentActivityCard = styled(Card)`
  padding: 1.5rem;
`;

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f9fafb;
  border-radius: 0.5rem;
`;

const ActivityIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  background: ${props => {
    switch (props.type) {
      case 'attendance': return '#10b981';
      case 'leave': return '#f59e0b';
      case 'profile': return '#3b82f6';
      default: return '#6b7280';
    }
  }};
`;

const ActivityContent = styled.div`
  flex: 1;
`;

const ActivityTitle = styled.div`
  font-weight: 500;
  color: #111827;
  margin-bottom: 0.25rem;
`;

const ActivityTime = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
`;

const AttendanceCard = styled(Card)`
  padding: 1.5rem;
`;

const AttendanceStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1rem 0;
  padding: 1rem;
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 0.5rem;
`;

const StatusIndicator = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => {
    switch (props.status) {
      case 'in': return '#10b981';
      case 'out': return '#ef4444';
      default: return '#6b7280';
    }
  }};
`;

const EmployeeDashboard = () => {
  const { user, employee } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [attendanceStatus, setAttendanceStatus] = useState('not-started');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleCheckIn = () => {
    setAttendanceStatus('in');
    // TODO: Call API to record check-in
  };

  const handleCheckOut = () => {
    setAttendanceStatus('out');
    // TODO: Call API to record check-out
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const recentActivities = [
    {
      id: 1,
      type: 'attendance',
      title: 'Checked in at 9:00 AM',
      time: '2 hours ago'
    },
    {
      id: 2,
      type: 'leave',
      title: 'Leave request approved',
      time: '1 day ago'
    },
    {
      id: 3,
      type: 'profile',
      title: 'Profile updated',
      time: '3 days ago'
    }
  ];

  return (
    <Layout>
      <DashboardContainer>
        <WelcomeSection>
          <WelcomeTitle>
            {getGreeting()}, {employee?.first_name || 'User'}! 👋
          </WelcomeTitle>
          <WelcomeSubtitle>
            {formatDate(currentTime)} • {formatTime(currentTime)}
          </WelcomeSubtitle>
        </WelcomeSection>

        <StatsGrid>
          <StatCard>
            <StatIcon color="#10b981">
              <CheckCircle size={24} />
            </StatIcon>
            <StatContent>
              <StatValue>22</StatValue>
              <StatLabel>Days Present This Month</StatLabel>
            </StatContent>
          </StatCard>

          <StatCard>
            <StatIcon color="#f59e0b">
              <Calendar size={24} />
            </StatIcon>
            <StatContent>
              <StatValue>2</StatValue>
              <StatLabel>Pending Leave Requests</StatLabel>
            </StatContent>
          </StatCard>

          <StatCard>
            <StatIcon color="#3b82f6">
              <Clock size={24} />
            </StatIcon>
            <StatContent>
              <StatValue>176</StatValue>
              <StatLabel>Hours Worked This Month</StatLabel>
            </StatContent>
          </StatCard>

          <StatCard>
            <StatIcon color="#8b5cf6">
              <TrendingUp size={24} />
            </StatIcon>
            <StatContent>
              <StatValue>95%</StatValue>
              <StatLabel>Attendance Rate</StatLabel>
            </StatContent>
          </StatCard>
        </StatsGrid>

        <ContentGrid>
          <div>
            <AttendanceCard>
              <Card.Header>
                <Card.Title>Today's Attendance</Card.Title>
                <Card.Subtitle>Track your work hours</Card.Subtitle>
              </Card.Header>
              <Card.Content>
                <AttendanceStatus>
                  <StatusIndicator status={attendanceStatus} />
                  <div>
                    <div style={{ fontWeight: 500 }}>
                      {attendanceStatus === 'in' && 'Checked In'}
                      {attendanceStatus === 'out' && 'Checked Out'}
                      {attendanceStatus === 'not-started' && 'Not Started'}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                      {attendanceStatus === 'in' && 'You are currently at work'}
                      {attendanceStatus === 'out' && 'You have completed your work day'}
                      {attendanceStatus === 'not-started' && 'Ready to start your work day?'}
                    </div>
                  </div>
                </AttendanceStatus>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <Button
                    variant="success"
                    onClick={handleCheckIn}
                    disabled={attendanceStatus === 'in'}
                  >
                    Check In
                  </Button>
                  <Button
                    variant="danger"
                    onClick={handleCheckOut}
                    disabled={attendanceStatus !== 'in'}
                  >
                    Check Out
                  </Button>
                </div>
              </Card.Content>
            </AttendanceCard>

            <QuickActionsCard style={{ marginTop: '2rem' }}>
              <Card.Header>
                <Card.Title>Quick Actions</Card.Title>
                <Card.Subtitle>Frequently used features</Card.Subtitle>
              </Card.Header>
              <Card.Content>
                <QuickActionsGrid>
                  <QuickActionButton variant="outline">
                    <User size={20} />
                    View Profile
                  </QuickActionButton>
                  <QuickActionButton variant="outline">
                    <Calendar size={20} />
                    Request Leave
                  </QuickActionButton>
                  <QuickActionButton variant="outline">
                    <Clock size={20} />
                    View Attendance
                  </QuickActionButton>
                  <QuickActionButton variant="outline">
                    <DollarSign size={20} />
                    View Payslip
                  </QuickActionButton>
                </QuickActionsGrid>
              </Card.Content>
            </QuickActionsCard>
          </div>

          <RecentActivityCard>
            <Card.Header>
              <Card.Title>Recent Activity</Card.Title>
              <Card.Subtitle>Your latest actions</Card.Subtitle>
            </Card.Header>
            <Card.Content>
              <ActivityList>
                {recentActivities.map((activity) => (
                  <ActivityItem key={activity.id}>
                    <ActivityIcon type={activity.type}>
                      {activity.type === 'attendance' && <Clock size={16} />}
                      {activity.type === 'leave' && <Calendar size={16} />}
                      {activity.type === 'profile' && <User size={16} />}
                    </ActivityIcon>
                    <ActivityContent>
                      <ActivityTitle>{activity.title}</ActivityTitle>
                      <ActivityTime>{activity.time}</ActivityTime>
                    </ActivityContent>
                  </ActivityItem>
                ))}
              </ActivityList>
            </Card.Content>
          </RecentActivityCard>
        </ContentGrid>
      </DashboardContainer>
    </Layout>
  );
};

export default EmployeeDashboard;

