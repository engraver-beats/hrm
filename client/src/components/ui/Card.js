import React from 'react';
import styled, { css } from 'styled-components';

const CardContainer = styled.div`
  background: white;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
  overflow: hidden;
  transition: box-shadow 0.2s ease;

  ${props => {
    switch (props.shadow) {
      case 'sm':
        return css`
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        `;
      case 'lg':
        return css`
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        `;
      default:
        return css`
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
        `;
    }
  }}

  ${props => {
    switch (props.padding) {
      case 'sm':
        return css`
          padding: 1rem;
        `;
      case 'lg':
        return css`
          padding: 2rem;
        `;
      default:
        return css`
          padding: 1.5rem;
        `;
    }
  }}

  ${props => props.hover && css`
    &:hover {
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }
  `}
`;

const CardHeader = styled.div`
  padding-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 1rem;
`;

const CardTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
  margin: 0 0 0.25rem 0;
`;

const CardSubtitle = styled.p`
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
`;

const CardContent = styled.div`
  /* Content styles can be added here if needed */
`;

const CardFooter = styled.div`
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
  margin-top: 1rem;
`;

const Card = ({ 
  children, 
  shadow = 'md', 
  padding = 'md', 
  hover = false,
  className,
  ...props 
}) => {
  return (
    <CardContainer 
      shadow={shadow} 
      padding={padding} 
      hover={hover}
      className={className}
      {...props}
    >
      {children}
    </CardContainer>
  );
};

// Compound components
Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Subtitle = CardSubtitle;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;

