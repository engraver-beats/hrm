import React, { useState } from 'react';
import styled from 'styled-components';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const LayoutContainer = styled.div`
  min-height: 100vh;
  background: #f9fafb;
`;

const MainContent = styled.main`
  margin-left: 16rem;
  margin-top: 4rem;
  padding: 2rem;
  min-height: calc(100vh - 4rem);

  @media (max-width: 768px) {
    margin-left: 0;
    padding: 1rem;
  }
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 30;
  display: ${props => props.show ? 'block' : 'none'};

  @media (min-width: 769px) {
    display: none;
  }
`;

const Layout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <LayoutContainer>
      <Navbar onMobileMenuToggle={handleMobileMenuToggle} />
      <Sidebar isOpen={isMobileMenuOpen} onClose={handleMobileMenuClose} />
      <Overlay show={isMobileMenuOpen} onClick={handleMobileMenuClose} />
      <MainContent>
        {children}
      </MainContent>
    </LayoutContainer>
  );
};

export default Layout;

