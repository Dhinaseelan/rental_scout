import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [listings, setListings] = useState([]);
    const [loading, setloading] = useState(true);
    const [error, setError] = useState("");
    const [user, setUser] = useState(null);
    const [form, setForm] = useState({
        title: "",
        location: "",
        price: "",
        bedrooms: "",
        description: "",
        image_url: "",
    });
    useEffect(() => {
        fetch("http://localhost:5000/api/listings")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch listings");
                }

                return res.json();
            })
            .then((data) => {
                setListings(data);
                setLoading(false);
            })
            .catch(() => {
                setError("Could not load listings");
                setLoading(false);
            });
    }, []);
    function handleSubmit(e) {
        e.preventDefault();

        fetch("http://localhost:5000/api/listings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
        })
            .then((res) => res.json())
            .then((newListing) => {
                setListings([...listings, newListing]);
                setForm({
                    title: "",
                    location: "",
                    price: "",
                    bedrooms: "",
                    description: "",
                    image_url: "",
                });
            });
    }
    function handleDelete(id) {
        fetch(`http://localhost:5000/api/listings/${id}`, {
            method: "DELETE",
        })
            .then((res) => res.json())
            .then(() => {
                setListings(listings.filter((listing) => listing.id !== id));
            });
    }
    function handleSave(listingId) {
        fetch("http://localhost:5000/api/saved-listings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                user_id: 1,
                listing_id: listingId,
            }),
        })
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
            });
    }
    return (
        <main>
            <h1>Rental Scout</h1>
            <p>Available rental listings</p>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Title"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                />

                <input
                    type="text"
                    placeholder="Location"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                />

                <input
                    type="number"
                    placeholder="Bedrooms"
                    value={form.bedrooms}
                    onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
                />

                <input
                    type="text"
                    placeholder="Description"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                />

                <button type="submit">Add Listing</button>
            </form>
            {loading && <p>Loading listings...</p>}
            {error && <p>{error}</p>}
            {listings.map((listing) => (
                <div key={listing.id}>
                    <h2>{listing.title}</h2>
                    <p>{listing.location}</p>
                    <p>₹{listing.price}</p>
                    <p>{listing.bedrooms} bedrooms</p>
                    <button type="button" onClick={() => handleDelete(listing.id)}>
                        Delete
                    </button>
                    <button type="button" onClick={() => handleSave(listing.id)}>
                        Save
                    </button>
                </div>

            ))}
            <p>Available rental listings</p>
        </main>
    );
}

export default App;