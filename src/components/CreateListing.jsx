import React, {useState} from 'react'
import styled from 'styled-components'
import {useUser} from '../common/contexts/UserContext';
import {auth} from '../../firebase-config';
import { useNavigate } from 'react-router-dom';
const Container = styled.form`
        display: flex;
        flex-direction: column;
        width: 100%;
        text-align: left;
        margin: 20px auto;
        background: white;
        border: solid 1px hsl(var(--border));
        padding: 20px;
        border-radius: 10px;
    `;
    const Category = styled.div`
        font-size: 14px;
        color: black;
        padding: 10px 0;
    `
    const ImageUpload = styled.label`
        width: 20%;
        border: 1px dashed hsl(var(--border));
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px 5px;
        border-radius: 10px;
        cursor: pointer;
        margin-bottom: 20px;
    `
    const MiniDiv = styled.div`
        display: flex; 
        flex-direction: column; 
        width: 48%;
    `
    const Publish = styled.button`
        width: 100%;
        background-color: hsl(var(--primary));
        color: white;
        cursor: pointer;
        padding: 10px;
        margin: 10px 0;
        border: none;
        border-radius: 10px;
        font-size: 1rem;
        font-weight: 600;
        font-family: Plus Jakarta Sans, sans-serif;
    `
    const PreviewRow = styled.div`
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        gap: 10px;
        margin-bottom: 20px;
    `
    const PreviewTile = styled.div`
        position: relative;
        cursor: grab;
        opacity: ${(props) => (props.$isDragging ? 0.4 : 1)};
        border: 2px solid ${(props) => (props.$isDragging ? 'hsl(var(--primary))' : 'transparent')};
        border-radius: 10px;
        transition: opacity 0.15s ease, border 0.15s ease;

        &:active {
            cursor: grabbing;
        }
    `
const CreateListing = () => {
    const navigate = useNavigate();
    const {user} = useUser();
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [draggedIndex, setDraggedIndex] = useState(null);
    const [listing, setListing] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: '',
        condition: '',
        location: '',
    });

    function handleDragStart(index) {
        setDraggedIndex(index);
    }

    function handleDragOver(e) {
        e.preventDefault();
    }

    function handleDrop(index) {
        if (draggedIndex === null || draggedIndex === index) {
            setDraggedIndex(null);
            return;
        }

        const newFiles = [...selectedFiles];
        const [movedFile] = newFiles.splice(draggedIndex, 1);
        newFiles.splice(index, 0, movedFile);
        
        const newPreviews = [...previews];
        const [movedPreview] = newPreviews.splice(draggedIndex, 1);
        newPreviews.splice(index, 0, movedPreview);

        setSelectedFiles(newFiles);
        setPreviews(newPreviews);
        setDraggedIndex(null);
    }
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const listing = await createListingWithImages(formData, selectedFiles);
            console.log('Listing created: ', listing);
            navigate(`/listing/${listing.id}`);
        } catch (error) {
            console.error(error);
        }
    }
    async function createListing(listingData) {
        const idToken = await auth.currentUser.getIdToken();
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/listings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${idToken}`,
            },
            credentials: 'include',
            body: JSON.stringify({
                title: listingData.title,
                description: listingData.description,
                price: listingData.price,
                category: listingData.category,
                condition_status: listingData.condition,
                location: listingData.location,
            }),
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to create listing');
        }

        const data = await response.json();
        return data.listing;
    }

    async function createListingWithImages(listingData, imageFiles) {
        console.log("Form data: ", formData);
        console.log("Files: ", selectedFiles);
        const listing = await createListing(listingData);
        if (imageFiles.length > 0) {
            const imageFormData = new FormData();
            imageFiles.forEach((file) => {
                imageFormData.append('images', file);
            })
            const idToken = await auth.currentUser.getIdToken();
            const imgResponse = await fetch(`${import.meta.env.VITE_BACKEND_URL}/listings/${listing.id}/images`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${idToken}`,
                },
                credentials: 'include',
                body: imageFormData,
                
            });
            if (!imgResponse.ok) {
                const error = await imgResponse.json();
                throw new Error(error.error || 'Image upload failed');
            }
        }
        return listing;
        /*const imageUrls = [];
        for (const file of imageFiles) {
            const safeName = file.name.replace(/[^a-zA-Z0-9.]/g, '_');
            const fileName = `${listing.id}/${Date.now()}-${safeName}`;
            const { error } = await supabase.storage.from('listing-images').upload(fileName, file);

            if (error) throw error;

            const {data: urlData} = supabase.storage.from('listing-images').getPublicUrl(fileName);

            imageUrls.push(urlData.publicUrl);
        }

        if (imageUrls.length > 0) {
            const imgResponse = await fetch(`${import.meta.env.VITE_BACKEND_URL}/listings/${listing.id}/images`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                credentials: 'include',
                body: JSON.stringify({imageUrls}),
            });
            if (!imgResponse.ok) {
                throw new Error('Listing created, but images failed to upload');
            }
        }
        return listing;*/
    }
  return (
    <Container onSubmit={handleSubmit}><h1>Create Listing</h1>
    <h3>List an item or service for fellow Wildcats</h3>
    <Category>Photos</Category>
    <ImageUpload>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-image-plus w-5 h-5 mb-1"><path d="M16 5h6"></path><path d="M19 2v6"></path><path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"></path><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path><circle cx="9" cy="9" r="2"></circle>
        <path d="M16 5h6"></path>
        <path d="M19 2v6"></path>
        <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"></path>
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
        <circle cx="9" cy="9" r="2"></circle>
        </svg>
        <span>Add</span>
        <input type="file" multiple hidden accept="image/*" 
        onChange={(e) => {
            const files = Array.from(e.target.files);

            if (files.length + selectedFiles.length > 10) {
                alert("You can upload a maximum of 10 photos");
                return;
            }
            setSelectedFiles([...selectedFiles, ...files]);
            const newPreviews = files.map(file => URL.createObjectURL(file));
            setPreviews([...previews, ...newPreviews]);
            }}/>
    </ImageUpload>

            <PreviewRow>
                {previews.map((src, index) => (
                    <PreviewTile key={src} draggable $isDragging={draggedIndex === index} onDragStart={() => handleDragStart(index)} onDragOver={handleDragOver} onDrop={() => handleDrop(index)} onDragEnd={() => setDraggedIndex(null)}>
                        <img src={src} alt="preview" style={{width: "90px",
                            height: "90px",
                            objectFit: "cover",
                            borderRadius: "10px",
                            border: "1px solid hsl(var(--border))"}}/>
                        <button type='button' onClick={() => {
                                                            URL.revokeObjectURL(previews[index]);
                                                            setSelectedFiles(selectedFiles.filter((_, i) => i !== index));
                                                            setPreviews(previews.filter((_, i) => i !== index));
                        }} style={{position: "absolute",
                                    top: "-8px",
                                    right: "-8px",
                                    borderRadius: "50%",
                                    border: "none",
                                    cursor: "pointer"}}>
                                        x
                                    </button>
                    </PreviewTile>
                ))}
            </PreviewRow>

    {/*
    {previews.map((src, index) => (
        <div key={src} style={{position: 'relative'}}>
            <img src={src} alt="preview" style={{width: "90px",
          height: "90px",
          objectFit: "cover",
          borderRadius: "10px",
          border: "1px solid hsl(var(--border))"}}/>
          <button type="button"
        onClick={() => {
            URL.revokeObjectURL(previews[index]);
          setSelectedFiles(
            
            selectedFiles.filter((_, i) => i !== index)
          );
          setPreviews(
            previews.filter((_, i) => i !== index)
          );
        }}
        style={{
          position: "absolute",
          top: "-8px",
          right: "-8px",
          borderRadius: "50%",
          border: "none",
          cursor: "pointer"
        }}>
            x
        </button>
        </div>
    ))}*/}
    <Category>Title *</Category>
    <input type="text" placeholder="What are you selling?" style={{border: 'solid 1px hsl(var(--border))', padding: '10px', borderRadius: '10px', fontFamily: "Plus Jakarta Sans, sans-serif"}} value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})}></input>
    <Category>Description</Category>
    <textarea placeholder="Describe your item, include details like brand, size, etc." style={{border: 'solid 1px hsl(var(--border))', padding: '10px', borderRadius: '10px', minHeight: '120px', fontFamily: "Plus Jakarta Sans, sans-serif"}} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
    <div style={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
        <MiniDiv>
            <Category>Price ($)*</Category>
            <input type="number" placeholder='0 for free' style={{border: 'solid 1px hsl(var(--border))', padding: '10px', borderRadius: '10px', fontFamily: "Plus Jakarta Sans, sans-serif"}} value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})}/>
        </MiniDiv>
        <MiniDiv>
            <Category>Category *</Category>
            <select name='Select' style={{border: 'solid 1px hsl(var(--border))', padding: '10px', borderRadius: '10px', fontFamily: "Plus Jakarta Sans, sans-serif"}} value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                <option value="" defaultValue>Select</option>
                <option value="Textbook">Textbook</option>
                <option value="Electronic">Electronic</option>
                <option value="Furniture">Furniture</option>
                <option value="Clothing">Clothing</option>
                <option value="Service">Service</option>
                <option value="Housing">Housing</option>
                <option value="Tickets">Tickets</option>
                <option value="Other">Other</option>

            </select>
        </MiniDiv>

        
        
    </div>
    <div style={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
            <MiniDiv>
                <Category>Condition</Category>
                <select name='Select' style={{border: 'solid 1px hsl(var(--border))', padding: '10px', borderRadius: '10px', fontFamily: "Plus Jakarta Sans, sans-serif"}} value={formData.condition} onChange={(e) => setFormData({...formData, condition: e.target.value})}>
                <option value="" defaultValue>Select</option>
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="N/A (Services)">N/A (Services)</option>

            </select>
            </MiniDiv>
            <MiniDiv>
                <Category>Location</Category>
                <input type="text" placeholder='e.g. Evanston, North Campus' style={{border: 'solid 1px hsl(var(--border))', padding: '10px', borderRadius: '10px', fontFamily: "Plus Jakarta Sans, sans-serif"}} value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})}/>
            </MiniDiv>
        </div>
    <Publish type="submit">Publish Listing</Publish>
    </Container>
  )
}

export default CreateListing