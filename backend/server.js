const express = require("express");
const cors = require("cors");
const listings = [
  {
    id: 1,
    title: "2BHK Apartment",
    location: "chennai",
    price: 10000,
    bedrooms: 2,
    description: "A clean 2bHK apartment near main road",
    imageUrl: "https://placehold.co/600x400",
  },
  {
    id: 2,
    title: "studio Room",
    location: "chennai",
    price: 10000,
    bedrooms: 2,
    description: "A clean 2bHK apartment near main road",
    imageUrl: "https://placehold.co/600x400",
  },
];
const app = express();
app.use(cors());
app.use(express.json());
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "rental scout api is running" });
});
app.get("/api/listings", (req, res) => {
  res.json(listings);
});
app.get("/api/listings/:id",(req,res)=>{
    const id=Number(req.params.id);
    const listing=listings.find((item)=>item.id===id);
    if(!listing){
        return res.status(404).json({message:"listing not found"});
    }
    res.json(listing);
})
app.post("/api/listings",(req,res)=>{
  const {title,location,price,bedrooms,description,imageUrl}=req.body;
  if(!title||!location||!price||!bedrooms||!description){
    return res.status(400).json({message:"please fill all required fields"});
  }
  const newListing={
    id:listings.length+1,title,location,price,bedrooms,description,imageUrl:imageUrl||"https://placehold.co/600x400"
  }
  listings.push(newListing);
  res.status(201).json(newListing);
});
app.listen(5000, () => {
  console.log("server running on http://localhost:5000");
});
