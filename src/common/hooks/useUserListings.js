import { useEffect, useState } from "react";

export function useUserListings(userId) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getListings() {
      try {
        setLoading(true);

        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/listings/user/${userId}`,
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch listings");
        }

        setListings(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (!userId) return;
    getListings();
  }, [userId]);

  const activeListings = listings.filter(
    (listing) => listing.status === "active",
  );

  const soldListings = listings.filter((listing) => listing.status === "sold");

  return {
    listings,
    activeListings,
    soldListings,
    loading,
    error,
  };
}
