import {useEffect, useState} from 'react'
import styled from 'styled-components'
import ListingTile from '../components/ListingTile'
import SearchTag from '../components/SearchTag'
import book from '../assets/book.png'
import { useUser } from '../common/contexts/UserContext'
const Container = styled.div`
        background-color: hsl(var(--background));
    `
    const Hero = styled.div`
        width: 80%;
        padding: 10%;
    `
    const HeroTitle = styled.h1`
        color: black;
        font-weight: bold;
    `
    const HeroSubTitle = styled.h3`
        color: gray;
        font-weight: 400;
    `
    const ListingContainer = styled.div`
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
    `
    const SearchBar = styled.input`
        width: 80%;
        margin: auto;
        border: solid 1px lightgray;
        line-height: 50px;
        font-size: 18px;
        padding: 0 10px;
        border-radius: 15px;
        &:focus {
        outline: none;
        border: 2px solid hsl(var(--primary));
        }
    `
    const TagsContainer = styled.div`
        display: flex;
        flex-direction: row;
        justify-content: center;
        flex-wrap: wrap;
    `
    const FiltersContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin: 15px 0;
`;
    const FilterDropdown = styled.div`
    position: relative;
    width: 200px;
`;

const DropdownButton = styled.button`
    width: 100%;
    padding: 10px;
    border-radius: 10px;
    border: 1px solid hsl(var(--border));
    background: white;
    cursor: pointer;
    text-align: left;
`;



const Option = styled.label`
    display: flex;
    gap: 10px;
    padding: 8px;
    cursor: pointer;

    &:hover {
        background: hsl(var(--accent));
    }
`;



const DropdownMenu = styled.div`
    position: absolute;
    top: 45px;
    width: 100%;
    background: white;
    border: 1px solid hsl(var(--border));
    border-radius: 10px;
    padding: 15px;
    z-index: 100;
`;
const Select = styled.select`
    border-radius: 20px;
    border: 1px solid hsl(var(--border));
    background: white;
    cursor: pointer;
    text-align: left;
    height: 39px;
    padding: 0 15px;
    margin: 5px;
`
const ResetButton = styled.button`
    padding: 10px 15px;
    border-radius: 20px;
    border: 1px solid hsl(var(--border));
    background: white;
    color: hsl(var(--primary));
    cursor: pointer;
    font-weight: 500;
    margin: 5px;

    &:hover {
        background-color: hsl(var(--accent));
    }
`;

const Home = () => {
    const {user} = useUser();
    const tags = ["All", "Textbooks", "Electronics", "Furniture", "Clothing", "Services", "Housing", "Tickets", "Other"];
    const [listings, setListings] = useState([]);
    const [dateFilter, setDateFilter] = useState("All");
    const [conditions, setConditions] = useState([]);
    const [conditionOpen, setConditionOpen] = useState(false);
    // make max max price
    const [priceRange, setPriceRange] = useState({
        min: 0,
        max: 500
    });
    const [priceOpen, setPriceOpen] = useState(false);
    const [sort, setSort] = useState("newest");
    const [search, setSearch] = useState("");
    const [selectedTags, setSelectedTags] = useState(["All"]);
    const conditionOptions = [
        "New",
        "Like New",
        "Good",
        "Fair"
    ]
    const categoryMap = {
        "Textbooks": "Textbook",
        "Electronics": "Electronic",
        "Furniture": "Furniture",
        "Clothing": "Clothing",
        "Services": "Service",
        "Housing": "Housing",
        "Tickets": "Tickets",
        "Other": "Other",
    }
    useEffect(() => {
        async function getListings() {
            const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/listings`);
            const data = await response.json();
            console.log("listings data:", data);
            setListings(data);
            console.log(listings);
        }
        getListings();
    }, [])
    
    const availableListings = (listings || []).filter((listing) => {
            return (
                listing.status === 'active'
            )
        });
    const filteredListings = (availableListings || []).filter((listing) => {
        const searchText = search.toLowerCase();
        const matchesSearch = 
            listing.title?.toLowerCase().includes(searchText) || 
            listing.description?.toLowerCase().includes(searchText) ||
            listing.category?.toLowerCase().includes(searchText);
        const matchesTags = selectedTags.includes("All") || selectedTags.some(tag => categoryMap[tag] === listing.category);
        
        const matchesCondition = conditions.length === 0 || conditions.includes(listing.condition_status);

        const matchesPrice = Number(listing.price) >= priceRange.min && Number(listing.price) <= priceRange.max;

        let matchesDate = true;

        const created = new Date(listing.created_at);
        const now = new Date();
        const daysAgo = (now - created) / (1000 * 60 * 60 * 24);

        if (dateFilter === "Today") {
            matchesDate = daysAgo <= 1;
        }
        if (dateFilter === "Week") {
            matchesDate = daysAgo <= 1;
        }
        if (dateFilter === "Month") {
            matchesDate = daysAgo <= 30;
        }
        return (matchesSearch && matchesTags && matchesCondition && matchesPrice && matchesDate);   
        
    }).sort((a, b) => {
        if (sort === "high") {
            return Number(b.price) - Number(a.price);
        }
        if (sort === "low") {
            return Number(a.price) - Number(b.price);
        }
        if (sort === "newest") {
            return new Date(b.created_at) - new Date(a.created_at);
        }
        if (sort === "oldest") {
            return new Date(a.created_at) - new Date(b.created_at);
        }
        return 0;
    });
    function handleTagClick(tag) {
        if (tag === "All") {
            setSelectedTags(["All"]);
            return;
        }

        setSelectedTags((prev) => {
            let updatedTags = prev.filter((t) => t !== "All");
            if (updatedTags.includes(tag)) {
                updatedTags = updatedTags.filter((t) => t !== tag);
            } else {
                updatedTags.push(tag);
            }
            return updatedTags.length === 0 ? ["All"] : updatedTags;
        })
        
    }
    function handleConditionChange(condition) {
        setConditions((prev) => 
            prev.includes(condition)
                ? prev.filter((c) => c !== condition)
                : [...prev, condition]
            )
        }
        function formatPrice() {
            if (priceRange.min === 0 && priceRange.max === 500) {
                return "Price";
            }

            if (priceRange.max === 500) {
                return `$${priceRange.min}+`;
            }

            return `$${priceRange.min} - $${priceRange.max}`;
        }

        function resetFilters() {
            setSearch("");
            setSelectedTags(["All"]);
            setConditions([]);
            setConditionOpen(false);
            setPriceOpen(false);
            setPriceRange({
                min: 0,
                max: 500
            });
            setDateFilter("All");
            setSort("newest");
        }
        const hasFilters =
            search !== "" ||
            !selectedTags.includes("All") ||
            conditions.length > 0 ||
            priceRange.min !== 0 ||
            priceRange.max !== 500 ||
            dateFilter !== "All" ||
            sort !== "newest";
    
    return (
        <Container>
        <Hero>
            <HeroTitle>Buy & Sell at <span style={{color: 'hsl(var(--primary))'}}>Northwestern</span></HeroTitle>
            <HeroSubTitle>The trusted marketplace for Wildcats – textbooks, <br></br> electronics, services & more.</HeroSubTitle>
        </Hero>
        <SearchBar placeholder='Search listings...' value={search} onChange={(e) => setSearch(e.target.value)}></SearchBar>
        <TagsContainer>
            {tags.map((t) => {
                return <SearchTag tag={t} key={t} onClick={() => handleTagClick(t)} selected={selectedTags.includes(t)}></SearchTag>
            })}
        </TagsContainer>
        <FiltersContainer>
            <Select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                <option value="All">Any time</option>
                <option value="Today">Today</option>
                <option value="Week">Past week</option>
                <option value="Month">Past month</option>
            </Select>
            <FilterDropdown>
                <DropdownButton onClick={() => setConditionOpen(!conditionOpen)}>
                    {conditions.length === 0 ? "Condition" : conditions.join(", ")}
                </DropdownButton>
                {conditionOpen && (
                    <DropdownMenu>
                        {conditionOptions.map((condition) => (
                            <Option key={condition}>
                                <input type="checkbox" checked={conditions.includes(condition)} onChange={() => handleConditionChange(condition)}/>
                            {condition}
                            </Option>
                            
                        ))}
                    </DropdownMenu>
                )}
            </FilterDropdown>
            <FilterDropdown>
    <DropdownButton onClick={() => setPriceOpen(!priceOpen)}>
        {formatPrice()}
    </DropdownButton>

    {priceOpen && (
        <DropdownMenu>
            <label>
                Min: ${priceRange.min}
            </label>

            <input
                type="range"
                min="0"
                max="500"
                value={priceRange.min}
                onChange={(e) =>
                    setPriceRange({
                        ...priceRange,
                        min: Math.min(
                            Number(e.target.value),
                            priceRange.max
                        )
                    })
                }
            />

            <label>
                Max: ${priceRange.max}
            </label>

            <input
                type="range"
                min="0"
                max="500"
                value={priceRange.max}
                onChange={(e) =>
                    setPriceRange({
                        ...priceRange,
                        max: Math.max(
                            Number(e.target.value),
                            priceRange.min
                        )
                    })
                }
            />
        </DropdownMenu>
    )}
</FilterDropdown>
            <Select name="" id="" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="">Sort</option>
                <option value="high">Price: High to Low</option>
                <option value="low">Price: Low to High</option>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
            </Select>
            {hasFilters && (
                <ResetButton onClick={resetFilters}>
                Reset
            </ResetButton>
            )}
            
            </FiltersContainer>
            <ListingContainer>
                {filteredListings?.length > 0 ? filteredListings.filter(listing => !user || listing.user_id !== user.id).map((listing, index) => {
                    return <ListingTile key={index} title={listing.title} description={listing.description} cost={listing.price} image={listing.first_image || book} id={listing.id} category={listing.category}></ListingTile>
                }) : <HeroSubTitle>No Listings Found</HeroSubTitle>}
            </ListingContainer>
        </Container>
    )
}

export default Home