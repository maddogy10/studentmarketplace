import React from 'react'
import styled from 'styled-components'

const SearchTag = ({tag, onClick, selected}) => {
    const Container = styled.button`
        padding: 10px 15px;
        margin: 5px;
        cursor: pointer;
        border-radius: 20px;
        border: solid 1px hsl(var(--border));
        &:hover {
        border: 1px solid hsl(var(--primary));
        }
        font-weight: 500;
        font-family: Plus Jakarta Sans, sans-serif;
        background-color: ${({selected}) => selected ? 'hsl(var(--primary))' : 'white'};
        color: ${({selected}) => selected? 'white' : 'hsl(var(--primary))'};
    `
  return (
    <Container onClick={onClick} selected={selected}>{tag}</Container>
  )
}

export default SearchTag