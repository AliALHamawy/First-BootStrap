import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const WorkBox = styled(Box)(({ theme }) => ({
  padding: '5px',
  overflow: 'hidden',
  position: 'relative',
  backgroundColor: '#fff',
  marginBottom: theme.spacing(3),
  borderRadius: '8px',
  transition: 'transform 0.3s ease',
  
  '&:hover': {
    transform: 'translateY(-5px)',
  },
  
  '&::before': {
    content: 'attr(data-work)',
    position: 'absolute',
    top: '10px',
    left: '10px',
    backgroundColor: 'var(--red-color)',
    color: 'var(--yallo-color)',
    padding: '5px 10px',
    borderRadius: '5px',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    zIndex: 1,
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  
  '&:hover::before': {
    opacity: 1,
  },
}));

const WorkImage = styled('img')({
  width: '100%',
  height: 'auto',
  display: 'block',
  borderRadius: '4px',
});

interface WorkItemProps {
  imageSrc: string;
  workType: string;
  alt?: string;
}

const WorkItem: React.FC<WorkItemProps> = ({ imageSrc, workType, alt = '' }) => {
  return (
    <WorkBox data-work={workType}>
      <WorkImage src={imageSrc} alt={alt} />
    </WorkBox>
  );
};

export default WorkItem;