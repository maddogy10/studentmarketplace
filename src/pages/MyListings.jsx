import React, {useState, useEffect} from 'react'
import styled from 'styled-components'
import ListingRect from '../components/ListingRect'
import { useUser } from '../common/contexts/UserContext'
import { useNavigate, useParams } from 'react-router-dom'
import {auth} from '../../firebase-config';
    const Hold = styled.div`
        background-color: hsl(var(--bg));
    `
    const Container = styled.div`
        width: 80%;
        margin: 20px auto;
    `
    const Header = styled.div`
        display: flex;
        align-items: center;
        justify-content: space-between;
    `
    const TitleDesc = styled.div`
        display: flex;
        flex-direction: column;
        text-align: left;
    `
    const NewListing = styled.button`
        font-family: Plus Jakarta Sans, sans-serif;
        background-color: hsl(var(--primary));
        color: white;
        border: none;
        border-radius: 15px;
        padding: 10px;
        font-weight: 500;
        font-size: 14px;
        cursor: pointer;
    `
        const Listings = styled.div`
        display: flex;
        flex-direction: column;
    `
    const ModalOverlay = styled.div`
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.4);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
`

const ModalBox = styled.div`
    background: white;
    padding: 30px;
    border-radius: 15px;
    display: flex;
    flex-direction: column;
    gap: 20px;
`

const ModalButtons = styled.div`
    display: flex;
    gap: 10px;
`
const MyListings = () => {

    const {user} = useUser();
    const [listings, setListings] = useState([]);
    const navigate = useNavigate();
    const [showDeleteModal, setShowDeleteModal] = useState(false);
const [listingToDelete, setListingToDelete] = useState(null);
    
        useEffect(() => {
            async function getUserListings() {
                const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/listings/user/${user.id}`);
                const data = await response.json();
                setListings(data);
                console.log(data);
            }
            if (user) {
                getUserListings();
            }
        }, [user]);
        async function handleDelete(id) {
            setListingToDelete(id);
            setShowDeleteModal(true);
        }
            
        
        async function confirmDelete() {
            try {
                const idToken = await auth.currentUser.getIdToken();

                const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/listings/${listingToDelete}`,
                    {
                        method: "DELETE",
                        credentials: 'include',
                        headers: {
                            Authorization: `Bearer ${idToken}`,
                        }
                    }
                );
                if (!response.ok) {
                    throw new Error("Failed to delete listing");
                }
                setListings((prev) => prev.filter((listing) => listing.id !== listingToDelete));

                setShowDeleteModal(false);
                setListingToDelete(null);
            } catch (error) {
                console.error("Delete failed: ", error);
            }
        }
        async function handleMarkSold(id, currentStatus) {
            const newStatus = currentStatus === "sold" ? "active" : "sold";
            try {
                const idToken = await auth.currentUser.getIdToken();
                const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/listings/${id}`,
                    {
                        method: "PUT",
                        credentials: 'include',
                        headers: {
                            "Content-Type": "application/json",
                            "Authorization": `Bearer ${idToken}`
                        },
                        body: JSON.stringify({
                            status: newStatus,
                        }),
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to mark sold");
                }

                setListings((prev) => 
                    prev.map((listing) =>
                    listing.id === id
                            ? {...listing, status: newStatus}
                        : listing
                    )
                );
            } catch (error) {
                console.error("Mark sold failed: ", error);
            }
        }
  return (
    <Hold>
        <Container>
            <Header>
                <TitleDesc><p style={{color: 'black', fontSize: '24px', fontWeight: 700}}>My Listings</p>
                <p style={{fontSize: '16px', fontWeight: 300}}>Manage your items and services</p>
                </TitleDesc>
                <NewListing onClick={() => navigate('/sell')}>New Listing</NewListing>
            </Header>
            <Listings>
                {listings.length == 0 ? <div style={{fontSize: '16px', fontWeight: 300, height: '100%', display: 'flex', flexDirection: 'column', flexGrow: 1}}>No listings</div> : 
                listings.map((listing, index) => {
                    return <a style={{textDecoration: 'none', cursor: 'pointer', color: 'inherit'}} href={`/listing/${listing.id}`}><ListingRect key={listing.id} title={listing.title} price={listing.price} image={listing.images?.[0]?.url} status={listing.status} id={listing.id} handleDelete={() => handleDelete(listing.id)} handleMarkSold={() => handleMarkSold(listing.id, listing.status)}></ListingRect></a>
                })}
            </Listings>
            {showDeleteModal && (
                <ModalOverlay>
                    <ModalBox>
                        <h3>Delete Listing?</h3>
                        <p>Are you sure you want to delete this listing?</p>

                        <ModalButtons>
                            <button onClick={() => {
                                setShowDeleteModal(false);
                                setListingToDelete(null);
                            }}>
                                Cancel
                            </button>
                            <button onClick={confirmDelete}>
                                Delete
                            </button>
                        </ModalButtons>
                    </ModalBox>
                </ModalOverlay>
            )}
        </Container>
    </Hold>
  )
}

export default MyListings