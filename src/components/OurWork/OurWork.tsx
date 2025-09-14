import React, { useState } from 'react';
import { Box, Container, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import SectionTitle from '../SectionTitle/SectionTitle';
import FilterButtons from '../FilterButtons/FilterButtons';
import WorkItem from '../WorkItem/WorkItem';

const OurWorkContainer = styled(Box)(({ theme }) => ({
  backgroundColor: 'var(--section-color)',
  textAlign: 'center',
  paddingTop: theme.spacing(5),
  paddingBottom: theme.spacing(5),
}));

const WorkGrid = styled(Stack)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: theme.spacing(3),
  
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
  
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(3, 1fr)',
  },
  
  [theme.breakpoints.up('lg')]: {
    gridTemplateColumns: 'repeat(4, 1fr)',
  },
}));

const OurWork: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const filters = ['All', 'Design', 'Code', 'Photo', 'App'];
  
  const workItems = [
    { id: 1, imageSrc: '/imegs/work-01.jpg', workType: 'Design', category: 'Design' },
    { id: 2, imageSrc: '/imegs/work-02.jpg', workType: 'Code', category: 'Code' },
    { id: 3, imageSrc: '/imegs/work-03.jpg', workType: 'Photo', category: 'Photo' },
    { id: 4, imageSrc: '/imegs/work-04.jpg', workType: 'App', category: 'App' },
    { id: 5, imageSrc: '/imegs/work-05.jpg', workType: 'Design', category: 'Design' },
    { id: 6, imageSrc: '/imegs/work-06.jpg', workType: 'Code', category: 'Code' },
    { id: 7, imageSrc: '/imegs/work-07.jpg', workType: 'Photo', category: 'Photo' },
    { id: 8, imageSrc: '/imegs/work-08.jpg', workType: 'App', category: 'App' },
  ];

  const filteredItems = activeFilter === 'All' 
    ? workItems 
    : workItems.filter(item => item.category === activeFilter);

  return (
    <OurWorkContainer>
      <Container maxWidth="lg">
        <SectionTitle
          title="We Make This"
          subtitle="prepare to be Amazing"
          imageSrc="/imegs/title.png"
        />
        
        <FilterButtons
          filters={filters}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
        
        <WorkGrid>
          {filteredItems.map((item) => (
            <WorkItem
              key={item.id}
              imageSrc={item.imageSrc}
              workType={item.workType}
              alt={`Work ${item.id}`}
            />
          ))}
        </WorkGrid>
      </Container>
    </OurWorkContainer>
  );
};

export default OurWork;