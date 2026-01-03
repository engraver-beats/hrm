import React, { useState } from 'react';
import styled from 'styled-components';
import { Bell, ChevronDown, User, Settings, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NavbarContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 4rem;
  background: white;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
  z-index: 50;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.25rem;
  font-weight: bold;
  color: #3b82f6;
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const NotificationButton = styled.button`
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.375rem;
  color: #6b7280;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;

const NotificationBadge = styled.span`
  position: absolute;
  top: 0.25rem;
  right: 0.25rem;
  width: 0.5rem;
  height: 0.5rem;
  background: #ef4444;
  border-radius: 50%;
  border: 2px solid white;
`;

const UserMenu = styled.div`
  position: relative;
`;

const UserButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.375rem;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
  }
`;

const UserAvatar = styled.div`
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: #3b82f6;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 500;
  font-size: 0.875rem;
`;

const UserInfo = styled.div`
  text-align: left;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const UserName = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
  color: #111827;
`;

const UserRole = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
  text-transform: capitalize;
`;

const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 0.5rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  min-width: 12rem;
  z-index: 50;
`;

const DropdownItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.875rem;
  color: #374151;
  text-align: left;
  transition: background-color 0.2s ease;

  &:hover {
    background: #f3f4f6;
  }

  &:first-child {
    border-radius: 0.375rem 0.375rem 0 0;
  }

  &:last-child {
    border-radius: 0 0 0.375rem 0.375rem;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.375rem;
  color: #6b7280;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  @media (max-width: 768px) {
    display: block;
  }
`;

const Navbar = ({ onMobileMenuToggle }) => {
  const { user, employee, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const getInitials = () => {
    if (employee?.first_name && employee?.last_name) {
      return `${employee.first_name[0]}${employee.last_name[0]}`.toUpperCase();
    }
    if (user?.email) {
      return user.email[0].toUpperCase();
    }
    return 'U';
  };

  const getUserName = () => {
    if (employee?.first_name && employee?.last_name) {
      return `${employee.first_name} ${employee.last_name}`;
    }
    return user?.email || 'User';
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <NavbarContainer>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <MobileMenuButton onClick={onMobileMenuToggle}>
          <Menu size={20} />
        </MobileMenuButton>
        <Logo>
          <span>🌊</span>
          Dayflow
        </Logo>
      </div>

      <NavActions>
        <NotificationButton>
          <Bell size={20} />
          <NotificationBadge />
        </NotificationButton>

        <UserMenu>
          <UserButton onClick={() => setShowUserMenu(!showUserMenu)}>
            <UserAvatar>
              {getInitials()}
            </UserAvatar>
            <UserInfo>
              <UserName>{getUserName()}</UserName>
              <UserRole>{user?.role || 'employee'}</UserRole>
            </UserInfo>
            <ChevronDown size={16} />
          </UserButton>

          {showUserMenu && (
            <Dropdown>
              <DropdownItem onClick={() => setShowUserMenu(false)}>
                <User size={16} />
                Profile
              </DropdownItem>
              <DropdownItem onClick={() => setShowUserMenu(false)}>
                <Settings size={16} />
                Settings
              </DropdownItem>
              <DropdownItem onClick={handleLogout}>
                <LogOut size={16} />
                Logout
              </DropdownItem>
            </Dropdown>
          )}
        </UserMenu>
      </NavActions>
    </NavbarContainer>
  );
};

export default Navbar;

