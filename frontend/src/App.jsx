import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api";

function App() {
  const [listings, setListings] = useState([]);
  const [savedListings, setSavedListings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });
  const [signupForm, setSignupForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    bedrooms: "",
    description: "",
    image_url: "",
  });

  useEffect(() => {
    fetch(`${API_URL}/listings`)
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

  function handleLogin(e) {
    e.preventDefault();

    fetch(`${API_URL}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginForm),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not log in");
        }

        return res.json();
      })
      .then((loggedInUser) => {
        setUser(loggedInUser);
        setLoginForm({ email: "", password: "" });
        setMessage(`Logged in as ${loggedInUser.name}`);
        setError("");
      })
      .catch(() => {
        setError("Could not log in");
      });
  }

  function handleLogout() {
    setUser(null);
    setSavedListings([]);
    setInquiries([]);
    setMessage("Logged out");
  }

  function handleSignup(e) {
    e.preventDefault();

    fetch(`${API_URL}/users/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signupForm),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not sign up");
        }

        return res.json();
      })
      .then(() => {
        setSignupForm({ name: "", email: "", password: "" });
        setMessage("Signup complete. You can log in now.");
        setError("");
      })
      .catch(() => {
        setError("Could not sign up");
      });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const url = editingId
      ? `${API_URL}/listings/${editingId}`
      : `${API_URL}/listings`;

    fetch(url, {
      method: editingId ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
        user_id: user ? user.id : null,
      }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not save listing");
        }

        return res.json();
      })
      .then((savedListing) => {
        if (editingId) {
          setListings(
            listings.map((listing) =>
              listing.id === savedListing.id ? savedListing : listing
            )
          );
        } else {
          setListings([...listings, savedListing]);
        }

        setForm({
          title: "",
          location: "",
          price: "",
          bedrooms: "",
          description: "",
          image_url: "",
        });
        setEditingId(null);
        setMessage(editingId ? "Listing updated" : "Listing added");
        setError("");
      })
      .catch(() => {
        setError("Could not save listing");
      });
  }

  function handleEdit(listing) {
    setEditingId(listing.id);
    setForm({
      title: listing.title,
      location: listing.location,
      price: listing.price,
      bedrooms: listing.bedrooms,
      description: listing.description,
      image_url: listing.image_url || "",
    });
  }

  function resetForm() {
    setForm({
      title: "",
      location: "",
      price: "",
      bedrooms: "",
      description: "",
      image_url: "",
    });
    setEditingId(null);
  }

  function handleDelete(id) {
    fetch(`${API_URL}/listings/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not delete listing");
        }

        return res.json();
      })
      .then(() => {
        setListings(listings.filter((listing) => listing.id !== id));
        setMessage("Listing deleted");
        setError("");
      })
      .catch(() => {
        setError("Could not delete listing");
      });
  }

  function handleSave(listingId) {
    fetch(`${API_URL}/saved-listings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: user.id,
        listing_id: listingId,
      }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not save listing");
        }

        return res.json();
      })
      .then(() => {
        setMessage("Listing saved");
        setError("");
      })
      .catch(() => {
        setError("Could not save listing");
      });
  }

  function handleInquiry(listingId) {
    fetch(`${API_URL}/inquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: user.id,
        listing_id: listingId,
        message: "Is this rental still available?",
      }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not send inquiry");
        }

        return res.json();
      })
      .then(() => {
        setMessage("Inquiry sent");
        setError("");
      })
      .catch(() => {
        setError("Could not send inquiry");
      });
  }

  function loadSavedListings() {
    fetch(`${API_URL}/saved-listings?user_id=${user.id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load saved listings");
        }

        return res.json();
      })
      .then((data) => {
        setSavedListings(data);
        setError("");
      })
      .catch(() => {
        setError("Could not load saved listings");
      });
  }

  function loadInquiries() {
    fetch(`${API_URL}/inquiries?user_id=${user.id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load inquiries");
        }

        return res.json();
      })
      .then((data) => {
        setInquiries(data);
        setError("");
      })
      .catch(() => {
        setError("Could not load inquiries");
      });
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Rental marketplace</p>
          <h1>Rental Scout</h1>
          <p className="hero-copy">
            Find and manage rental homes with listings, saved places, and
            renter inquiries in one simple workspace.
          </p>
        </div>
        <div className="hero-stats" aria-label="Rental Scout summary">
          <div>
            <strong>{listings.length}</strong>
            <span>Listings</span>
          </div>
          <div>
            <strong>{savedListings.length}</strong>
            <span>Saved</span>
          </div>
          <div>
            <strong>{inquiries.length}</strong>
            <span>Inquiries</span>
          </div>
        </div>
      </section>

      {user ? (
        <div className="auth-panel">
          <div>
            <p className="eyebrow">Current user</p>
            <h2>{user.name}</h2>
          </div>
          <button className="button-secondary" type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      ) : (
        <section className="auth-grid">
          <form onSubmit={handleLogin}>
            <h2>Login</h2>
            <label>
              Email
              <input
                type="email"
                placeholder="test@example.com"
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, email: e.target.value })
                }
              />
            </label>
            <label>
              Password
              <input
                type="password"
                placeholder="Your password"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
              />
            </label>
            <button type="submit">Login</button>
          </form>

          <form onSubmit={handleSignup}>
            <h2>Signup</h2>
            <label>
              Name
              <input
                type="text"
                placeholder="Your name"
                value={signupForm.name}
                onChange={(e) =>
                  setSignupForm({ ...signupForm, name: e.target.value })
                }
              />
            </label>
            <label>
              Email
              <input
                type="email"
                placeholder="you@example.com"
                value={signupForm.email}
                onChange={(e) =>
                  setSignupForm({ ...signupForm, email: e.target.value })
                }
              />
            </label>
            <label>
              Password
              <input
                type="password"
                placeholder="Create password"
                value={signupForm.password}
                onChange={(e) =>
                  setSignupForm({ ...signupForm, password: e.target.value })
                }
              />
            </label>
            <button type="submit">Signup</button>
          </form>
        </section>
      )}

      <form className="listing-form" onSubmit={handleSubmit}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">Owner tools</p>
            <h2>{editingId ? "Edit listing" : "Add a rental listing"}</h2>
          </div>
          <p>Keep the listing clear so renters can decide quickly.</p>
        </div>

        <div className="form-grid">
          <label>
            Title
            <input
              type="text"
              placeholder="2BHK Apartment"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </label>

          <label>
            Location
            <input
              type="text"
              placeholder="Chennai"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </label>

          <label>
            Price
            <input
              type="number"
              placeholder="12000"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
          </label>

          <label>
            Bedrooms
            <input
              type="number"
              placeholder="2"
              value={form.bedrooms}
              onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
            />
          </label>

          <label className="wide-field">
            Description
            <input
              type="text"
              placeholder="Clean apartment near main road"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </label>

          <label className="wide-field">
            Image URL
            <input
              type="text"
              placeholder="https://placehold.co/600x400"
              value={form.image_url}
              onChange={(e) => setForm({ ...form, image_url: e.target.value })}
            />
          </label>
        </div>

        <div className="button-row">
          <button type="submit">
            {editingId ? "Update Listing" : "Add Listing"}
          </button>
          {editingId && (
            <button className="button-secondary" type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading && <p className="status">Loading listings...</p>}
      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}

      <section className="dashboard">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Renter activity</p>
            <h2>User Dashboard</h2>
          </div>
          {user && (
            <div className="button-row">
              <button type="button" onClick={loadSavedListings}>
                Load Saved Listings
              </button>
              <button type="button" onClick={loadInquiries}>
                Load Inquiries
              </button>
            </div>
          )}
        </div>

        {!user && <p className="empty-state">Login to see saved listings and inquiries.</p>}

        {user && (
          <>
            <div className="dashboard-grid">
              <div>
                <h3>Saved Listings</h3>
                {savedListings.length === 0 && (
                  <p className="empty-state">No saved listings loaded yet.</p>
                )}
                {savedListings.map((listing) => (
                  <p className="dashboard-item" key={listing.id}>
                    {listing.title}
                  </p>
                ))}
              </div>

              <div>
                <h3>Inquiries</h3>
                {inquiries.length === 0 && (
                  <p className="empty-state">No inquiries loaded yet.</p>
                )}
                {inquiries.map((inquiry) => (
                  <p className="dashboard-item" key={inquiry.id}>
                    <strong>{inquiry.listing_title}</strong>: {inquiry.message}
                  </p>
                ))}
              </div>
            </div>
          </>
        )}
      </section>

      <div className="section-heading listings-heading">
        <div>
          <p className="eyebrow">Available homes</p>
          <h2>Listings</h2>
        </div>
        <p>{listings.length} rental places found</p>
      </div>

      <section className="listing-grid">
        {listings.map((listing) => (
          <div className="listing-card" key={listing.id}>
            {listing.image_url && (
              <img src={listing.image_url} alt={listing.title} loading="lazy" />
            )}
            <div className="listing-content">
              <div>
                <p className="listing-location">{listing.location}</p>
                <h2>{listing.title}</h2>
              </div>
              <p className="listing-description">{listing.description}</p>
              <div className="listing-meta">
                <span>Rs. {listing.price}</span>
                <span>{listing.bedrooms} bedrooms</span>
              </div>
            </div>
            <div className="button-row">
              {user && (
                <>
                  <button className="button-secondary" type="button" onClick={() => handleSave(listing.id)}>
                    Save
                  </button>
                  <button
                    className="button-secondary"
                    type="button"
                    onClick={() => handleInquiry(listing.id)}
                  >
                    Send Inquiry
                  </button>
                </>
              )}
              <button type="button" onClick={() => handleEdit(listing)}>
                Edit
              </button>
              <button className="button-danger" type="button" onClick={() => handleDelete(listing.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

export default App;
