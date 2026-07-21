import React, {useEffect, useState} from 'react'
import styled from 'styled-components'
import book from '../assets/book.png'
import ToggleSwitch from '../components/ToggleSwitch'
import {useUser} from '../common/contexts/UserContext'
import {auth} from '../../firebase-config'
import { onAuthStateChanged } from 'firebase/auth'
const Hold = styled.div`
        background-color: hsl(var(--background));
    `
    const Container = styled.div`
        width: 50%;
        margin: 20px auto;
        display: flex;
        flex-direction: column;
        text-align: left;
    `
    const ProfileUpdates = styled.div`
        display: flex;
        flex-direction: column;
        text-align: left;
        background-color: white;
        border: 1px solid hsl(var(--border));
        border-radius: 10px;
        padding: 20px;
        margin-top: 20px;
    `
    const ProfileDetails = styled.div`
        display: flex;
    `
    const SectionTitle = styled.p`
        font-size: 16px;
        font-weight: 600;
        color: black;
    `
    const SectionDesc = styled.p`
        font-size: 14px;
        font-weight: 400;
        color: hsl(var(--muted-foreground));
    `
    const Category = styled.p`
        font-size: 14px;
        font-weight: 500;
        color: black;
    `
    const Subtitle = styled.p`
        color: hsl(var(--muted-foreground));
        font-size: 12px;
        font-weight: 300;
    `
    const SaveChangesButton = styled.button`
        color: white;
        background-color: hsl(var(--primary));
        border: none;
        border-radius: 10px;
        width: 150px;
        padding: 10px;
        font-weight: 700;
        font-family: Plus Jakarta Sans, sans-serif;
        cursor: pointer;
    `
    const NotificationsContainer = styled.div`
        display: flex;
        flex-direction: column;
        text-align: left;
        background-color: white;
        border: 1px solid hsl(var(--border));
        border-radius: 10px;
        padding: 20px;
        margin-top: 20px;

    `
    const NotificationTitle = styled.div`
        display: flex;
        margin-bottom: 20px;
    `
    const NotificationOption = styled.div`
        display: flex;
        align-items: center;
        text-align: left;
        justify-content: space-between;
    `
    const NotifTitle = styled.div`
        color: black;
        font-size: 14px;
        font-weight: 500;
    `
    const PrivacyContainer = styled.div`
        display: flex;
        flex-direction: column;
        text-align: left;
        background-color: white;
        border: 1px solid hsl(var(--border));
        border-radius: 10px;
        padding: 20px;
        margin-top: 20px;

    `
const Settings = () => {
    const {user} = useUser();
    const [listingNotifications, setListingNotifications] = useState(false);
    const [priceDropNotifications, setPriceDropNotifications] = useState(false);
    const [messageNotification, setMessageNotifications] = useState(false);
    const [weeklyDigestNotifications, setWeeklyDigestNotifications] = useState(false);
    const [showEmailSetting, setShowEmailSetting] = useState(false);
    const [publicSetting, setPublicSetting] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [username, setUsername] = useState("");
    const [settingsLoaded, setSettingsLoaded] = useState(false);
    const [settingsChanged, setSettingsChanged] = useState(false);
    
    useEffect(() => {
        if (user) {
            setFirstName(user.firstname || "");
            setLastName(user.lastname || "");
            setUsername(user.username || "");
        }
    }, [user]);
    
    async function handleSaveChanges() {
        try {
        const idToken = await auth.currentUser.getIdToken();
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/auth/update-profile`, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${idToken}`,
            },
            credentials: 'include',
            body: JSON.stringify({
                username,
                firstname: firstName,
                lastname: lastName
            })
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || "Failed to update profile");
        }
        alert("Profile updated!")
    } catch (error) {
        console.error("Update failed:", error);
    }
    }
    useEffect(() => {
    async function fetchNotificationSettings(user) {
            const idToken = await user.getIdToken();
            const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/settings/`, {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${idToken}`,
                },

            });
            const settings = await response.json();
            setListingNotifications(settings.listing_notifications);
            setPriceDropNotifications(settings.price_drop_notifications);
            setMessageNotifications(settings.message_notifications);
            setWeeklyDigestNotifications(settings.weekly_digest_notifications);
            setShowEmailSetting(settings.show_email_to_buyers);
            setPublicSetting(settings.public_profile);
            setSettingsLoaded(true);
            console.log("Got settings")
        }
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) fetchNotificationSettings(user);
        })
        return () => unsubscribe();
            
    }, []);
    useEffect(() => {
        if (!settingsLoaded || !settingsChanged) return;
        console.log("SAVING SETTINGS", {
        listingNotifications,
        priceDropNotifications,
        messageNotification,
        weeklyDigestNotifications,
        showEmailSetting,
        publicSetting
        });
        async function saveSettings() {
        try {
        const idToken = await auth.currentUser.getIdToken();
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/settings`, {
            method: 'PUT',
            headers: {
                "Content-Type": 'application/json',
                Authorization: `Bearer ${idToken}`,
            },
            body: JSON.stringify({
                listing_notifications: listingNotifications,
                price_drop_notifications: priceDropNotifications,
                message_notifications: messageNotification,
                weekly_digest_notifications: weeklyDigestNotifications,
                show_email_to_buyers: showEmailSetting,
                public_profile: publicSetting,
            })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || "Failed to save settings");
        }
        console.log("Settings saved!");
                    
        } catch (error) {
            console.error("Error saving settings: ", error);
        }
        }

        saveSettings();    
    }, [settingsLoaded, settingsChanged, listingNotifications, priceDropNotifications, messageNotification, weeklyDigestNotifications, showEmailSetting, publicSetting])
    const updateSetting = (setter) => (value) => {
        setter(value);
        setSettingsChanged(true);
    }
  return (
    <Hold>
        <Container>
            <p style={{color: 'black', fontSize: '1.5rem', fontWeight: 700}}>Settings</p>
            <p style={{color: 'hsl(var(--muted-foreground))', fontSize: '16px', fontWeight: 500}}>Manage your account and preferences</p>
            <ProfileUpdates>
                <ProfileDetails>
                    <img src={book} alt="profile pic" style={{width: '50px', borderRadius: '10px', aspectRatio: '1/1', objectFit: 'cover', marginRight: '20px'}}/>
                    <div>
                        <SectionTitle>Profile</SectionTitle>
                        <SectionDesc>Update your display name</SectionDesc>
                    </div>
                </ProfileDetails>
                <Category>Display Name</Category>
                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                    <input type="text" value={firstName} name="firstName" id="" onChange={(e) => setFirstName(e.target.value)} style={{border: '1px solid hsl(var(--input))', padding: '10px', borderRadius: '10px', color: 'black', width: '45%'}} placeholder='First Name'/>
                    <input type="text" value={lastName} name="lastName" id="" onChange={(e) => setLastName(e.target.value)} style={{border: '1px solid hsl(var(--input))', padding: '10px', borderRadius: '10px', color: 'black', width: '45%'}} placeholder='Last Name'/>
                </div>
                <input type="text" value={username} name="username" id="" onChange={(e) => setUsername(e.target.value)} style={{border: '1px solid hsl(var(--input))', padding: '10px', borderRadius: '10px', color: 'black', marginTop: '10px'}} placeholder='Username'/>
               <Category>Email</Category>
                <input type="email" name="email" id="" style={{backgroundColor: 'hsl(var(--muted))', border: '1px solid hsl(var(--input))', padding: '10px', borderRadius: '10px', cursor: 'not-allowed'}} readOnly placeholder={user?.email || ""}/>
                <Subtitle>Email cannot be changed</Subtitle>
                <SaveChangesButton type="button" onClick={handleSaveChanges}>Save Changes</SaveChangesButton>
            </ProfileUpdates>
            <NotificationsContainer>
                <NotificationTitle>
                    <img src={book} alt="profile pic" style={{width: '50px', borderRadius: '10px', aspectRatio: '1/1', objectFit: 'cover', marginRight: '20px'}}/>
                    <div>
                        <SectionTitle>Notifications</SectionTitle>
                        <SectionDesc>Choose what you hear about</SectionDesc>
                    </div>
                </NotificationTitle>
                <NotificationOption>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <NotifTitle>New Listings</NotifTitle>
                        <Subtitle>When items in your saved categories are posted</Subtitle>
                    </div>
                    <ToggleSwitch id="listingNotification" label="" checked={listingNotifications} onChange={updateSetting(setListingNotifications)}></ToggleSwitch>
                </NotificationOption>
                <NotificationOption>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <NotifTitle>Price Drops</NotifTitle>
                        <Subtitle>When a listing you viewed drops in price</Subtitle>
                    </div>
                    <ToggleSwitch id="priceDropNotification" label="" checked={priceDropNotifications} onChange={updateSetting(setPriceDropNotifications)}></ToggleSwitch>
                </NotificationOption>
                <NotificationOption>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <NotifTitle>Messages</NotifTitle>
                        <Subtitle>When sellers reply to your inquiries</Subtitle>
                    </div>
                    <ToggleSwitch id="messageNotification" label="" checked={messageNotification} onChange={updateSetting(setMessageNotifications)}></ToggleSwitch>
                </NotificationOption>
                <NotificationOption>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <NotifTitle>Weekly Digest</NotifTitle>
                        <Subtitle>A summary of marketplace activity each Sunday</Subtitle>
                    </div>
                    <ToggleSwitch id="weeklyDigestNotification" label="" checked={weeklyDigestNotifications} onChange={updateSetting(setWeeklyDigestNotifications)}></ToggleSwitch>
                </NotificationOption>
            </NotificationsContainer>
            <PrivacyContainer>
                <NotificationOption>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <NotifTitle>Show Email to Buyers</NotifTitle>
                        <Subtitle>Your email appears on your listings</Subtitle>
                    </div>
                    <ToggleSwitch id="emailSettings" label="" checked={showEmailSetting} onChange={updateSetting(setShowEmailSetting)}></ToggleSwitch>
                </NotificationOption>
                <NotificationOption>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <NotifTitle>Public Profile</NotifTitle>
                        <Subtitle>Other Wildcats can view your listings</Subtitle>
                    </div>
                    <ToggleSwitch id="publicSetting" label="" checked={publicSetting} onChange={updateSetting(setPublicSetting)}></ToggleSwitch>
                </NotificationOption>
            </PrivacyContainer>
        </Container>
    </Hold>
  )
}

export default Settings