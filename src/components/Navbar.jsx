import React from 'react'
import styled from 'styled-components'
import { useUser } from '../common/contexts/UserContext';
import { NavLink } from 'react-router-dom';
const Navbar = () => {
    const NavDiv = styled.div`
        width: 100%;
        box-shadow: 0 1px 2px 1px lightgray;
        border-bottom: solid 1px hsl(var(--border));
        padding: 10px 0px;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        background-color: white;
    `
    const LogoDiv = styled.div`
        width: 20%;
    `
    const NavLinks = styled.div`
        display: flex;
        flex-direction: row;
        padding: 0 10px;
    `
    const Link = styled(NavLink)`
        background-color: white;
        padding: 5px 10px;
        border: none;
        margin: 10px;
        border-radius: 15px;
        color: gray;
        font-family: Plus Jakarta Sans, sans-serif;
        cursor: pointer;
        text-decoration: none;
        font-weight: 500;
        font-size: 14px;
        
    `
    const {user, isLoading} = useUser();
    console.log("Navbar user:", user);
    console.log("Navbar loading:", isLoading);
    return (
        <>
        <NavDiv>
            <LogoDiv>WildMarket</LogoDiv>
            <NavLinks>
                <Link style={{backgroundColor: '#8A2CE2', color: '#fff'}} to="/">Browse</Link>
                <Link to="/sell">Sell</Link>
                <Link to="/my-listings">My Listings</Link>
                {!isLoading && (
                    user ? <Link to="/profile">Account</Link> : <Link to="/login">Login</Link>
                )}
                
            </NavLinks>
        </NavDiv>
        </>
        
    )
}

export default Navbar