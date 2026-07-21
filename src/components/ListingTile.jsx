import React from 'react'
import styled from 'styled-components'
import listingfiller from '../assets/listingfiller.png'
import { useNavigate } from 'react-router-dom';
 const Container = styled.div`
        width: 30%;
        height: auto;
        border-radius: 1rem;
        border: solid 1px hsl(var(--border));
        background-color: hsl(var(--card));
        display: flex;
        flex-direction: column;
        margin: 10px;
        overflow: hidden;
        box-sizing: border-box;
        cursor: pointer;
        position: relative;
    `;
    const ListingImage = styled.img`
        width: 100%;
        aspect-ratio: 1/1;
    `
    const TitleCost = styled.div`
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        font-size: 16px;
    `
    const Title = styled.div`
        padding: 10px;
        color: hsl(var(--foreground));
    `
    const Cost = styled.div`
        padding: 10px;
        color: hsl(var(--primary));
    `   
    const Description = styled.div`
        font-size: 14px;
        color: hsl(var(--muted-foreground));
        font-weight: 400;
        text-align: left;
        padding: 0 10px;
    `
    const Text = styled.div`
    padding: 5px;
    `
    const Category = styled.div`
        position: absolute;
        top: 10px;
        left: 10px;
        border-radius: 15px;
        padding: 2px 10px;
        z-index: 20;
        background-color: white;
        
    `
const ListingTile = ({title, cost, description, image, id, category}) => {
   const navigate = useNavigate();
  return (
    <Container onClick={() => navigate(`/listing/${id}`)}>
        <Category>{category}</Category>
        <ListingImage src={image}></ListingImage>
        <Text>
        <TitleCost>
            <Title>{title}</Title>
            <Cost>{cost}</Cost>
        </TitleCost>
        <Description>
            {description}
        </Description>
        </Text>
    </Container>
  )
}

export default ListingTile