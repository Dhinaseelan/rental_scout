import { useEffect, useState } from "react";
import "./App.css";

function App() {
    useEffect(() => {
        const [listings, setlistings] = useEffect();
        fetch("http://localhost:5000/api/listings")
            .then((res) => res.json())
            .then((data) => setlistings(data))
            .catch((error) => console.log(error))
    }, []);
    return (<>
        <main>
            <h1>Rental Scout</h1>
            <p>Find rental</p>
            <h2>Available Listings</h2>
            {listings.map((listings) => (
                <div key={listings.id}>
                    <h3>{listings.title}</h3>
                    <p>{listings.location}</p>
                    <p>{listings.price}</p>
                    <p>{listings.bedrooms}</p>
                </div>
            ))}
        </main>
    </>)
}
