import React from 'react'
import CreateListing from '../components/CreateListing'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
const Hold = styled.div`
  width: 100%;
  background-color: hsl(var(--background));
`
const Container = styled.div`
  width: 50%;
  margin: 20px auto;
  display: flex;
  flex-direction: column;
  align-items: start;
`
const BackButton = styled.button`
  border: none;
  border-radius: 10px;
  color: hsl(var(--muted-foreground));
  background-color: inherit;
  cursor: pointer;
  padding: 10px 20px;
  font-weight: 500;
  font-size: 14px;
  display: flex;
  align-items: center;
  &:hover {
    background-color: hsl(var(--accent));
    color: hsl(var(--primary));
  }
`

const Sell = () => {
  const navigate = useNavigate();
  return (
    <Hold>
    <Container>
      <BackButton onClick={() => navigate(-1)}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left w-4 h-4 mr-2" style={{marginRight: '10px'}}><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg> Back</BackButton>
        <CreateListing></CreateListing>
    </Container>
    </Hold>
    
  )
}

export default Sell