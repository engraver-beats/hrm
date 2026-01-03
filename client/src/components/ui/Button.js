import React from 'react';
import styled, { css } from 'styled-components';

const ButtonBase = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: none;
  border-radius: 0.375rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  ${props => props.fullWidth && css`
    width: 100%;
  `}

  /* Size variants */
  ${props => {
    switch (props.size) {
      case 'sm':
        return css`
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
        `;
      case 'lg':
        return css`
          padding: 1rem 1.5rem;
          font-size: 1.125rem;
        `;
      default:
        return css`
          padding: 0.75rem 1.25rem;
          font-size: 1rem;
        `;
    }
  }}

  /* Color variants */
  ${props => {
    switch (props.variant) {
      case 'secondary':
        return css`
          background: #6b7280;
          color: white;
          
          &:hover:not(:disabled) {
            background: #4b5563;
          }
        `;
      case 'danger':
        return css`
          background: #ef4444;
          color: white;
          
          &:hover:not(:disabled) {
            background: #dc2626;
          }
        `;
      case 'success':
        return css`
          background: #10b981;
          color: white;
          
          &:hover:not(:disabled) {
            background: #059669;
          }
        `;
      case 'outline':
        return css`
          background: transparent;
          color: #3b82f6;
          border: 1px solid #3b82f6;
          
          &:hover:not(:disabled) {
            background: #3b82f6;
            color: white;
          }
        `;
      default:
        return css`
          background: #3b82f6;
          color: white;
          
          &:hover:not(:disabled) {
            background: #2563eb;
          }
        `;
    }
  }}
`;

const Spinner = styled.div`
  width: 1rem;
  height: 1rem;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const Button = ({ 
  children, 
  loading = false, 
  disabled = false, 
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  onClick,
  type = 'button',
  ...props 
}) => {
  return (
    <ButtonBase
      type={type}
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </ButtonBase>
  );
};

export default Button;

