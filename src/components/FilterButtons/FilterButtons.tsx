import React, { useState } from 'react';
import { Box, Button, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

const FilterContainer = styled(Stack)(({ theme }) => ({
  marginTop: theme.spacing(5),
  marginBottom: theme.spacing(5),
  justifyContent: 'center',
  alignItems: 'center',
  gap: theme.spacing(1),
  flexDirection: 'row',
  flexWrap: 'wrap',
}));

const FilterButton = styled(Button)<{ active?: boolean }>(({ theme, active }) => ({
  padding: '0.5rem 1rem',
  borderRadius: '25px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: '500',
  textTransform: 'capitalize',
  transition: 'all 0.3s ease',
  backgroundColor: active ? 'var(--red-color)' : 'transparent',
  color: active ? 'var(--yallo-color)' : theme.palette.text.primary,
  
  '&:hover': {
    backgroundColor: active ? 'var(--red-color)' : 'var(--yallo-color)',
    color: active ? 'var(--yallo-color)' : 'var(--red-color)',
  },
}));

interface FilterButtonsProps {
  filters: string[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const FilterButtons: React.FC<FilterButtonsProps> = ({ 
  filters, 
  activeFilter, 
  onFilterChange 
}) => {
  return (
    <FilterContainer>
      {filters.map((filter) => (
        <FilterButton
          key={filter}
          active={activeFilter === filter}
          onClick={() => onFilterChange(filter)}
        >
          {filter}
        </FilterButton>
      ))}
    </FilterContainer>
  );
};

export default FilterButtons;