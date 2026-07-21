import React, {useEffect, useState} from 'react'
import styled from 'styled-components'
import book from '../assets/book.png'
import hero from '../assets/hero.png'
import listingfiller from '../assets/listingfiller.png'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'
const Hold = styled.div`
        width: 100%;
        background-color: hsl(var(--background));
        height: 100%;
    `
    const Container = styled.div`
        width: 50%;
        margin: 20px auto;
        display: flex;
        flex-direction: column;
        align-items: start;
    `
    const InfoContainer = styled.div`
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
    `
    const InfoRight = styled.div`
        display: flex;
        flex-direction: column;  
        margin-left: 10px;
        width: 35%; 
        justify-content: space-evenly;
    `
    const Title = styled.h1`
        font-size: 24px;
        font-weight: 700;
        margin: 5px 0;
        text-align: left;
        letter-spacing: 0;
    `
    const Description = styled.p`
        background-color: white;
        border-radius: 10px;
        border: solid 1px hsl(var(--border));
        padding: 20px;
        width: 100%;
        text-align: left;
        font-weight: 400;
        line-height: 2rem;
        margin-top: 40px;
    `
    const Price = styled.p`
        text-align: left;
        font-size: 30px;
        font-weight: 800;
        color: hsl(var(--primary));
        margin: 5px 0;
    `
    const Category = styled.p`
        background-color: hsl(var(--accent));
        color: hsl(var(--primary));
        padding: 0 10px;
        border-radius: 15px;
        font-size: 12px;
        font-weight: 600;
        box-shadow: 0px 1px 2px lightgray;
    `
    const Condition = styled.p`
        background-color: white;
        color: black;
        padding: 0 10px;
        border-radius: 15px;
        font-size: 12px;
        font-weight: 600;
        box-shadow: 0px 1px 2px lightgray;
        margin-left: 10px;
    `
    const Location = styled.p`
        text-align: left;
        margin: 5px 0;
        font-weight: 400;
        color: hsl(var(--muted-foreground));
        font-size: 14px;
    `
    const DatePosted = styled.p`
        text-align: left;
        margin: 5px 0;
        font-weight: 400;
        color: hsl(var(--muted-foreground));
        font-size: 14px;
    `
    const SellerInfo = styled.div`
        width: 100%;
        border-radius: 10px;
        background-color: hsl(var(--border)/0.5);
        display: flex;
        flex-direction: column;
        padding: 10px;
        box-sizing: border-box;
        margin: 5px 0;
    `
    const ImageContainer = styled.div`
        width: 60%;
        aspect-ratio: 3/2;
        display: flex;
        flex-direction: row;
        position: relative;
    `
    const Images = styled.div`
        width: 100%;
        aspect-ratio: 1/1;
        display: flex;
        flex-direction: row;
        position: relative;
    `

    const ImageShown = styled.img`
        width: 100%; 
        aspect-ratio: 1/1; 
        object-fit: cover;
        border-radius: 15px;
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

const ContactSeller = styled.button`
    background-color: hsl(var(--primary));
    color: white;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    border-radius: 10px;
    padding: 10px;
`
const SellerWriting = styled.div`
    display: flex; 
    margin-bottom: 10px;
    &:hover {
        color: hsl(var(--primary));
        cursor: pointer;
        background-color: hsl(var(--accent));
    }
`
const FullListing = () => {
    const {listingId} = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [listing, setListing] = useState(null);
    const [notFound, setNotFound] = useState(false);
    const [loading, setLoading] = useState(true);
    const imgArr = listing?.images ?? [];
    console.log(imgArr);
    const [index, setIndex] = useState(0);
    function handleNext() {
        setIndex((prev) => Math.min(prev + 1, imgArr?.length - 1));
        console.log(index)
    }
    function handlePrev() {
        setIndex((prev) => Math.max(prev-1, 0));
        console.log(index);
    }
        const ArrowLeft = styled.div`
        width: 20px;
        z-index: 2000;
        position: absolute;
        left: 0;
        background-color: rgba(128, 128, 128, 0.5);
        top: 45%;
        box-sizing: border-box;
        cursor: pointer;
        color: white;
        border-top-right-radius: 10px;
        border-bottom-right-radius: 10px;
        padding: 5px;
        display: ${index == 0 ? 'none' : 'block'};
    `
    const ArrowRight = styled.div`
        width: 20px;
        z-index: 2000;
        position: absolute;
        right: 0;
        background-color: rgba(128, 128, 128, 0.5);
        top: 45%;
        color: white;
        box-sizing: border-box;
        cursor: pointer;
        border-top-left-radius: 10px;
        border-bottom-left-radius: 10px;
        padding: 5px;
        display: ${index === imgArr?.length - 1 ? 'none' : 'block'};
        `
    const SellerName = styled.p`
    color: black;
    font-weight: 600;
    ${SellerWriting}:hover & {
        color: hsl(var(--primary));
    }
`
const PostedDuration = styled.p`
    color: hsl(var(--muted-foreground));
    font-size: 12px;
    ${SellerWriting}:hover & {
        color: hsl(var(--primary));
    }
`
    
    
    useEffect(() => {
        if (!listingId) return;
        async function getListing() {
            const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/listings/${listingId}`);
            const data = await response.json();
            if (response.status === 404) {
                setNotFound(true);
                setLoading(false);
                return;
            }
            if (!response.ok) {
                console.error(data.error);
            }
            console.log(data);
            setListing(data);
            setLoading(false);
        }
        getListing();
        console.log("listing info: ", listing);
    }, [listingId])
    useEffect(() => {
        console.log("listing state changed: ", listing);
    }, [listing])
    useEffect(() => {
     if (!listing) return;
    async function getUserById() {
        try {
            const id = await listing.user_id;
            const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/auth/user/${id}`);
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error);
            }
            console.log(data);
            setUser(data);
        } catch (error) {
            console.error("Error fetching user: ", error);
        }
    }
    getUserById();
   
    }, [listing])

    function getPostedTime(dateString) {
        const postedDate = new Date(dateString);
        const now = new Date();
        const diffMs = now - postedDate;
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffDays < 1) {
            return "Today";
        } else if (diffDays === 1) {
            return "1 day ago";
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else if (diffDays < 30) {
            const weeks = Math.floor(diffDays / 7);
            return `${weeks} ${weeks === 1 ? "week" : "weeks"} ago`;
        } else if (diffDays < 365) {
            const months = Math.floor(diffDays / 30);
            return `${months} ${months === 1 ? "month" : "months"} ago`;
        } else {
            const years = Math.floor(diffDays / 365);
            return `${years} ${years === 1 ? 'year' : 'years'} ago`;
        }
    }

    if (loading) {
        return <p>Loading...</p>;
    }
    if (notFound) {
        return (
            <div>
                <h2>Listing not found</h2>
                <p>This listing may have been deleted or no longer exists.</p>
            </div>
        )
    }
    
  return (
    <Hold>
        <Container>
            <BackButton onClick={() => navigate(-1)}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left w-4 h-4 mr-2" style={{marginRight: '10px'}}><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg> Back</BackButton>
            <InfoContainer>
                <ImageContainer>
                    <Images>
                        <ImageShown src={imgArr.length > 0 ? imgArr[index].url : listingfiller} alt="" style={{transition: 'ease'}}/>
                    </Images>
                    <ArrowLeft onClick={handlePrev}>&lt;</ArrowLeft>
                    <ArrowRight onClick={handleNext}>&gt;</ArrowRight>
                </ImageContainer>
                <InfoRight>
                    <div style={{display: 'flex'}}>
                        <Category>{listing?.category}</Category>
                        <Condition>{listing?.condition_status}</Condition>
                    </div>
                    
                    <Title>{listing?.title}</Title>
                    <Price>${listing?.price}</Price>
                    <SellerInfo>
                        <SellerWriting onClick={() => navigate(`/seller-profile/${user?.id}`)}>
                            <div style={{backgroundColor: 'hsl(var(--primary)/0.1)', borderRadius: '50%', display: 'flex', padding: '10px', aspectRatio: '1/1', alignItems: 'center', justifyContent: 'center', marginRight: '10px'}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>
                            <div style={{display: 'flex', flexDirection: 'column', textAlign: 'left'}}>
                                <SellerName>{user?.firstname} {user?.lastname}</SellerName>
                                <PostedDuration>Posted {getPostedTime(listing?.created_at)}</PostedDuration>
                            </div>
                        </SellerWriting>
                        <ContactSeller
                        onClick={() => {
                            window.location.href = `mailto:${user?.email}?subject=${encodeURIComponent(`Interested in your ${listing?.title}`)}&body=${encodeURIComponent(
                                `Hi ${user?.firstname}, \n\nI'm interested in your listing "${listing?.title}". Is it still available?`
                            )}`;
                        }}
                        >Contact Seller</ContactSeller>
                    </SellerInfo>
                    <Location>{listing?.location}</Location>
                    <DatePosted>{new Date(listing?.created_at).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                    })}</DatePosted>
                </InfoRight>
            </InfoContainer>
            <Description>
                <span style={{color: 'black', fontWeight: '700'}}>Description <br /></span>
                {listing?.description}
            </Description>
        </Container>
    </Hold>
  )
}

export default FullListing