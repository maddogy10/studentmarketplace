import React, {useEffect, useState} from 'react'
import styled from 'styled-components'
import { useUser } from '../common/contexts/UserContext';
import { signOut } from 'firebase/auth';
import {auth} from '../../firebase-config';
import { useNavigate } from 'react-router-dom';
    const Hold = styled.div`
        background-color: hsl(var(--background));
        min-height: 100vh;
    `
    const Container = styled.div`
        width: 50%;
        margin: auto;
        margin-top: 20px;
    `;
    const Header = styled.div`
        box-sizing: border-box;
        width: 100%;
        border-radius: 15px;
        background-color: hsl(var(--primary));
        text-align: left;
        color: white;
        padding: 40px 20px;
        font-size: 24px;
        font-weight: 700;
        display: flex;
        flex-direction: row;
    `;
    const Tag = styled.div`
        background-color: #fff3;
        font-size: 12px;
        padding: 2px 10px;
        border-radius: 20px;
        width: 50px;
        display: flex;
        justify-content: center;
    `;
    const PFP = styled.div`
        background-color: #fff3;
        text-align: center;
        height: 90px;
        aspect-ratio: 1/1;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        margin-right: 20px;
    `
    const Stats = styled.div`
        width: 100%;
        display: flex;
        gap: 20px;
        margin-top: 20px;
    `;
    const StatsContainer = styled.div`
        display: flex;
        flex-direction: column;
        flex: 1;
        background-color: #fff;
        align-items: center;
        border: 1px solid hsl(var(--border));
        color: black;
        padding: 20px;
        border-radius: 15px;
    `
    const SVGDiv = styled.div`
        background-color: hsl(var(--accent));
        border-radius: 15px;
        display: flex;
        align-items: center;
        padding: 8px;
    `
    const ActivityContainer = styled.div`
        background-color: white;
        display: flex;
        flex-direction: column;
        border-radius: 15px;
        border: 1px solid hsl(var(--border));
        padding: 10px;
        margin-top: 20px;
    `
    const Activity = styled.div`
        width: 95%;
        display: flex;
        justify-content: space-between;
        margin: auto;
        border-radius: 15px;
        cursor: pointer;
        &:hover {
            background-color: hsl(var(--muted));
        }
        align-items: center;
        padding: 0 10px;
    `;
    const ActivityLeft = styled.div`
        display: flex;
    `
    const ActivityDesc = styled.div`
        display: flex;
        flex-direction: column;
        text-align: left;
    `
    const ActivityTitle = styled.div`
        display: flex;
        justify-content: space-between;
        padding: 20px;
        color: black;
        font-weight: 600;
        align-items: center;
    `
    const Status = styled.div`
        border-radius: 20px;
        background-color: hsl(var(--accent));
        color: hsl(var(--accent-foreground));
        display: flex;
        align-items: center;
        height: 20px;
        padding: 5px 10px;
        font-size: 12px;
        font-weight: 300;
    `
    const ActionsContainer = styled.div`
        background-color: white;
        border-radius: 15px;
        border: 1px solid hsl(var(--border));
        padding: 10px 0;
        display: flex;
        flex-direction: column;
        margin-top: 20px;
    `
    const Action = styled.a`
        width: 95%;
        margin: 5px auto;
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: black;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        padding: 5px 15px;
        border-radius: 15px;
        &:hover {
            background-color: hsl(var(--muted));
        }
            text-decoration: none;
    `
    const ViewAll = styled.a`
        font-weight: '500';
        color: hsl(var(--primary)); 
        font-size: 12px; 
        text-decoration: none;
        &:hover {
        text-decoration: underline;
        }
    `
    const Logout = styled.button`
        width: 100%;
        border-radius: 10px;
        border: 1px solid hsl(var(--destructive)/0.3);
        color: hsl(var(--destructive));
        background-color: transparent;
        cursor: pointer;
        padding: 10px;
        font-family: Plus Jakarta Sans;
        font-weight: 500;
        font-size: 14px;
        &:hover {
            background-color: hsl(var(--destructive)/0.05);
        }
            margin: 20px 0;
    `
const Profile = () => {
    const {user, logout} = useUser();
    const [listings, setListings] = useState([]);
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
            navigate("/login");
        } catch (error) {
            console.error("Logout failed: ", error);
        }
    }    
    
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

    let numActive = 0;
    let numSold = 0;
    for (let listing of listings) {
        if (listing.status == 'active') {
            numActive++;
        } else if (listing.status === 'sold') {
            numSold++;
        }
    }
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
    
  return (
    <Hold>
    <Container>
        <Header>
            <PFP>{user?.firstname.substring(0, 1)}{user?.lastname.substring(0, 1)}</PFP>
            <div>
                {user?.firstname || ""} {user?.lastname || ""}
                <span style={{fontSize: '14px', fontWeight: '300'}}><br />{user?.email || ""}</span>
                <Tag>Student</Tag>
            </div>
        </Header>
        <Stats>
            <StatsContainer>
                <SVGDiv>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent-foreground))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package w-4 h-4 text-accent-foreground"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg>
                </SVGDiv>
                {listings.length}
                <br />
                <span style={{color: 'hsl(var(--muted-foreground))', fontWeight: '300', fontSize: '.75rem'}}>Total Listings</span>
            </StatsContainer>
            <StatsContainer>
                <SVGDiv>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent-foreground))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up w-4 h-4 text-accent-foreground"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                </SVGDiv>
                {numActive}
                <br />
                <span style={{color: 'hsl(var(--muted-foreground))', fontWeight: '300', fontSize: '.75rem'}}>Active</span>
            </StatsContainer>
            <StatsContainer>
                <SVGDiv>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent-foreground))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-4 h-4 text-accent-foreground"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </SVGDiv>
                {numSold}
                <br />
                <span style={{color: 'hsl(var(--muted-foreground))', fontWeight: '300', fontSize: '.75rem'}}>Sold</span>
            </StatsContainer>
        </Stats>
        <ActivityContainer>
            <ActivityTitle>Recent Activity
                <ViewAll href="/my-listings">View all</ViewAll>
            </ActivityTitle>
            {listings.slice(0, 6).map((listing, index) => (
                
                    <Activity key={index}>
                <ActivityLeft>
                    <div style={{display: 'flex', alignItems: 'center', width: '40px'}}>
                    📦
                    </div>
                    <ActivityDesc><p style={{color: 'black', fontWeight: '500', fontSize: '14px'}}>{listing.title}</p>
                    <p style={{color: 'hsl(var(--muted-foreground))', fontWeight: '300', fontSize: '12px'}}>{listing.category} • {getPostedTime(listing.created_at)}</p>
                    </ActivityDesc>
                </ActivityLeft>
                <Status>{listing.status}</Status>
            </Activity>
                
            ))
                
        }
            
        </ActivityContainer>
        <ActionsContainer>
            <Action href='/my-listings'>
                <div style={{display: 'flex', margin: '0 10px', alignItems: 'center'}}>
                <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center" style={{backgroundColor: 'hsl(var(--accent))', display: 'flex', alignContent: 'center', padding: '5px', borderRadius: '10px'}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent-foreground))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package w-4 h-4 text-accent-foreground"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg></div>
                <p style={{margin: '0 10px'}}>Manage My Listings</p>
                </div>
                <p style={{color: 'hsl(var(--muted-foreground))'}}>&gt;</p>
            </Action>
            <Action href='/sell'>
                <div style={{display: 'flex', margin: '0 10px', alignItems: 'center'}}>
                <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center" style={{backgroundColor: 'hsl(var(--accent))', display: 'flex', alignContent: 'center', padding: '5px', borderRadius: '10px'}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent-foreground))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package w-4 h-4 text-accent-foreground"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg></div>
                <p style={{margin: '0 10px'}}>Create New Listing</p>
                </div>
                <p style={{color: 'hsl(var(--muted-foreground))'}}>&gt;</p>
            </Action>
            <Action href='/settings'>
                <div style={{display: 'flex', margin: '0 10px', alignItems: 'center'}}>
                <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center" style={{backgroundColor: 'hsl(var(--accent))', display: 'flex', alignContent: 'center', padding: '5px', borderRadius: '10px'}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent-foreground))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package w-4 h-4 text-accent-foreground"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg></div>
                <p style={{margin: '0 10px'}}>Settings</p>
                </div>
                <p style={{color: 'hsl(var(--muted-foreground))'}}>&gt;</p>
            </Action>
        </ActionsContainer>
        <Logout onClick={handleLogout}>Log Out</Logout>
    </Container>
    </Hold>
  )
}

export default Profile