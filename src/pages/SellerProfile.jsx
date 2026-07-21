import React, {useEffect, useState} from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import book from '../assets/book.png'
import styled from 'styled-components'
import { useUserListings } from '../common/hooks/useUserListings'
import ListingTile from '../components/ListingTile'
import NotFound from './not-found/NotFound'
const Container = styled.div`
    width: 70%;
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
  margin: 20px 0;
  font-weight: 500;
  font-size: 14px;
  display: flex;
  align-items: center;
  &:hover {
    background-color: hsl(var(--accent));
    color: hsl(var(--primary));
  }
`
const InfoContainer = styled.div`
    border: 1px solid hsl(var(--border));
    border-radius: 10px;
    background-color: white;
    display: flex;
    padding: 30px;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
`
const InfoLeft = styled.div`
    display: flex;
`
const InfoWritten = styled.div`
    display: flex;
    flex-direction: column;
    text-align: left;
    margin-left: 10px;
`
const Initials = styled.div`
width: 80px;
height: 80px;
background-color: hsl(var(--accent));
    aspect-ratio: 1/1;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    flex-shrink: 0;
    font-size: 24px;
    color: hsl(var(--primary));
    font-weight: 700;

`
const Name = styled.h1`
    color: black;
    font-weight: 700;
    font-size: 20px;
    margin: 0;
    letter-spacing: 0;
`
const Email = styled.p`
    color: hsl(var(--muted-foreground));
    font-size: 14px;
    display: flex;
    align-items: center;
    font-weight: 300;
`
const ListingIcon = styled.div`
    background-color: hsl(var(--accent));
    color: hsl(var(--secondary-foreground));
    font-size: 12px;
    font-weight: 600;
    width: 50%;
    text-align: center;
    border-radius: 15px;
`
const ContactButton = styled.button`
    background-color: hsl(var(--primary));
    color: white;
    font-weight: 500;
    font-family: Plus Jakarta Sans;
    border: none;
    border-radius: 10px;
    padding: 10px 20px;
    display: flex;
    align-items: center;
`
const ListingSection = styled.h2`
    color: hsl(var(--foreground));
    font-weight: 600;
    font-size: 16px;
    margin-top: 20px;
`
const ActiveListings = styled.div`
    display: flex;
    flex-wrap: wrap;
`
const SellerProfile = () => {
    const navigate = useNavigate();
    const {userId} = useParams();
    const [seller, setSeller] = useState(null);
    const [sellerNotFound, setSellerNotFound] = useState(false);
    const {activeListings, soldListings, loading, error} =useUserListings(userId);
    console.log(activeListings);
    useEffect(() => {
        async function getSeller() {
            try {
                const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/auth/user/${userId}`);
                if (!response.ok) {
                    setSellerNotFound(true);
                    return;
                }
                const data = await response.json();
                setSeller(data);
            } catch (error) {
                console.error("Failed to fetch seller: ", error);
                setSellerNotFound(true);
            }
        }
        getSeller();
    }, [userId]);
    if (loading) {
        return <p>Loading...</p>;
    }
    if (error) {
        return <p>{error}</p>;
    }
    
    if (error || !seller) {
        return <NotFound/>
    }
  return (
    <Container>
        <BackButton onClick={() => navigate(-1)}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left w-4 h-4 mr-2" style={{marginRight: '10px'}}><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg> Back</BackButton>
        <InfoContainer>
            <InfoLeft>
                {sellerNotFound ? (
                    <>
                    <Initials>?</Initials>
                <InfoWritten>
                    <Name>User Not found</Name>
                    <Email>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail w-3.5 h-3.5" style={{marginRight: '10px'}}><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                        This user does not exist
                    </Email>
                </InfoWritten>
                </>
                ) : ( 
                    <>
                <Initials>{seller?.firstname?.[0]} {seller?.lastname?.[0]}</Initials>
                <InfoWritten>
                    <Name>{seller?.firstname} {seller?.lastname}</Name>
                    <Email>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail w-3.5 h-3.5" style={{marginRight: '10px'}}><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                        {seller?.email}
                    </Email>
                    <ListingIcon>{activeListings?.length} active listing{activeListings?.length > 1 ?  "s" : activeListings?.length == 0 ? "s" : ""}</ListingIcon>
                </InfoWritten></>)}
            </InfoLeft>
            <ContactButton>
                <svg style={{marginRight: '10px'}}xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail w-4 h-4"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                Contact
            </ContactButton>
        </InfoContainer>
    <ListingSection>Active Listings</ListingSection>
    <ActiveListings>
        {activeListings?.length > 0 ? activeListings.map(listing => (
            <ListingTile key={listing?.id} title={listing?.title} cost={listing?.price} description={listing?.description} image={listing?.images?.[0]?.url || book} id={listing?.id}></ListingTile>
        )) : <Email style={{textAlign: 'center', width: '100%', margin: '20px auto'}}>No active listings</Email>}
    </ActiveListings>
    <ListingSection>Sold Listings</ListingSection>
    <ActiveListings>
        {activeListings?.length > 0 ? soldListings.map(listing => (
            <ListingTile key={listing.id} title={listing.title} cost={listing.price} description={listing.description} image={listing?.images?.[0]?.url || book} id={listing.id}></ListingTile>
        )): <Email style={{textAlign: 'center', width: '100%', margin: '20px auto'}}>No sold listings</Email>}
    </ActiveListings>
    </Container>
  )
}

export default SellerProfile