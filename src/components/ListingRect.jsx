import React from 'react'
import styled from 'styled-components'
import book from '../assets/book.png'
import { useNavigate } from 'react-router-dom'
    const Container = styled.div`
        width: 100%;
        background-color: white;
        border-radius: 15px;
        border: solid 1px hsl(var(--border));
        display: flex;
        justify-content: space-between;
        align-items: start;
        padding: 10px;
        margin: 10px 0;
    `
    const Img = styled.img`
        aspect-ratio: 1/1;
        width: 100px;
        margin-right: 20px;
    `
    const LeftDiv = styled.div`
        display: flex;
    `
    const DescContainer = styled.div`
        display: flex;
        flex-direction: column;
        text-align: left;
    `
    const SoldDelete = styled.div`
        display: flex;
        align-items: center;
    `
    const MarkSold = styled.button`
        color: black;
        border: 1px solid hsl(var(--border));
        border-radius: 10px;
        background-color: ${props => props.$sold ? 'hsl(var(--muted))' : 'white'};
        padding: 6px 10px;
        margin-right: 10px;
        font-family: Plus Jakarta Sans, sans-serif;
        font-weight: 500;
        font-size: 12px;
        cursor: pointer;
    `
    const Delete = styled.button`
        color: red;
        border: 1px solid hsl(var(--border));
        border-radius: 10px;
        background-color: white;
        padding: 5px 10px;
        font-family: Plus Jakarta Sans, sans-serif;
        font-weight: 500;
        font-size: 12px;
        cursor: pointer;
    `
    const Edit = styled.button`
        color: hsl(var(--primary));
        border: 1px solid hsl(var(--border));
        border-radius: 10px;
        background-color: white;
        padding: 5px 10px;
        font-family: Plus Jakarta Sans, sans-serif;
        font-weight: 500;
        font-size: 12px;
        margin-right: 10px;
        cursor: pointer;
    `
    const Modal = styled.div`
        width: 50%;
        height: 50%;
        display: block;
        position: absolute;
    `
const ListingRect = ({title, price, image, status, id, handleDelete, handleMarkSold}) => {
    const navigate = useNavigate();
    
  return (
    <Container>
        <LeftDiv>
            <Img src={image || book}></Img>
            <DescContainer>
                <p>{title}</p>
                <p>{price}</p>
                <SoldDelete>
                    <MarkSold onClick={handleMarkSold} $sold={status === 'sold'}>{status === 'active' ? 'Mark Sold' : 'Sold'}</MarkSold>
                    <Edit onClick={() => navigate(`/edit/${id}`)}>Edit</Edit>
                    <Delete onClick={handleDelete}>Delete</Delete>
                </SoldDelete>
            </DescContainer>
        </LeftDiv>
    </Container>
  )
}

export default ListingRect