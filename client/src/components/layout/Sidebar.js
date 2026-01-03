import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import styled from 'styled-components';
import {
  LayoutDashboard,
  Users,
  Clock,
  Calendar,
  DollarSign,
  User,
  Settings,
  HelpCircle,
  BarChart3
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const SidebarContainer = styled.aside`
  position: fixed;
  top: 4rem;
  left: 0;
  width: 16rem;
  height: calc(100vh - 4rem);
  background: white;
  border-right: 1px solid #e5e7eb;
  overflow-y: auto;
  z-index: 40;

  @media (max-width: 768px) {
    transform: translateX(${props => props.isOpen ? '0' : '-100%'});
    transition: transform 0.3s ease;
  }
`;

const SidebarContent = styled.div`
  padding: 1.5rem 0;
`;

const MenuSection = styled.div`
  margin-bottom: 2rem;
`;

const MenuTitle = styled.h3`
  font-size: 0.75rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 1rem 1.5rem;
`;

const MenuList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const MenuItem = styled.li`
  margin: 0;
`;

const MenuLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  color: #6b7280;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &.active {
    background: #eff6ff;
    color: #3b82f6;
    border-left-color: #3b82f6;
  }
`;

const MenuIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
`;

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const isAdmin = user?.role === 'admin' || user?.role === 'hr';

  const employeeMenuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/profile', icon: User, label: 'My Profile' },
    { path: '/attendance', icon: Clock, label: 'Attendance' },
    { path: '/leave', icon: Calendar, label: 'Leave Requests' },
    { path: '/payroll', icon: DollarSign, label: 'Payroll' },
  ];

  const adminMenuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/employees', icon: Users, label: 'Employees' },
    { path: '/attendance', icon: Clock, label: 'Attendance Management' },
    { path: '/leave', icon: Calendar, label: 'Leave Management' },
    { path: '/payroll', icon: DollarSign, label: 'Payroll Management' },
    { path: '/reports', icon: BarChart3, label: 'Reports' },
  ];

  const commonMenuItems = [
    { path: '/settings', icon: Settings, label: 'Settings' },
    { path: '/help', icon: HelpCircle, label: 'Help & Support' },
  ];

  const menuItems = isAdmin ? adminMenuItems : employeeMenuItems;

  return (
    <SidebarContainer isOpen={isOpen}>
      <SidebarContent>
        <MenuSection>
          <MenuTitle>Main Menu</MenuTitle>
          <MenuList>
            {menuItems.map((item) => (
              <MenuItem key={item.path}>
                <MenuLink
                  to={item.path}
                  className={isActive(item.path) ? 'active' : ''}
                  onClick={onClose}
                >
                  <MenuIcon>
                    <item.icon size={20} />
                  </MenuIcon>
                  {item.label}
                </MenuLink>
              </MenuItem>
            ))}
          </MenuList>
        </MenuSection>

        <MenuSection>
          <MenuTitle>General</MenuTitle>
          <MenuList>
            {commonMenuItems.map((item) => (
              <MenuItem key={item.path}>
                <MenuLink
                  to={item.path}
                  className={isActive(item.path) ? 'active' : ''}
                  onClick={onClose}
                >
                  <MenuIcon>
                    <item.icon size={20} />
                  </MenuIcon>
                  {item.label}
                </MenuLink>
              </MenuItem>
            ))}
          </MenuList>
        </MenuSection>
      </SidebarContent>
    </SidebarContainer>
  );
};

export default Sidebar;

