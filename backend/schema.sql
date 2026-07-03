CREATE TABLE
    listings (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        location TEXT NOT NULL,
        price INTEGER NOT NULL,
        bedrooms INTEGER NOT NULL,
        description TEXT NOT NULL,
        image_url TEXT
    )
 
INSERT INTO listings (title,location,price,bedrooms,description,image_url)
VALUES(
        '2BHK Apartment',
    'Chennai',
    10000,
    2,
    'A clean 2BHK apartment near main road',
    'https://placehold.co/600x400'
),
(
    'Studio Room',
    'Chennai',
    8000,
    1,
    'A small studio room for one person',
    'https://placehold.co/600x400'
);