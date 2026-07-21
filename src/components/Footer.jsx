import React from 'react'
import styled from 'styled-components'

const Container = styled.div`
    width: 100%;
    margin: 0 auto;
    padding: 40px 0;
    text-align: center;
    background-color: hsl(var(--background));
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`
const Version = styled.div`
    border: 1px solid hsl(var(--border));
    color: black;
    font-weight: 600;
    font-size: 12px;
    width: 50px;
    border-radius: 15px;
`
const Footer = () => {
  return (
    <Container>
        <p style={{fontSize: '14px', color: 'hsl(var(--muted-foreground))', fontWeight: '400'}}>WildMarket • Northwestern Campus Marketplace</p>
        <Version>v1.0.0</Version>
    </Container>
  )
}

export default Footer