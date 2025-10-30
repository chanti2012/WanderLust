🏕️ WanderLust
🌍 A Full-Stack Travel Listing Web App inspired by Airbnb

WanderLust lets users create, explore, and manage travel listings with ease. Built using the MERN (MongoDB, Express, Node.js) stack (with EJS templating), this project demonstrates authentication, CRUD operations, image uploads, and map integration — all in one place.

🚀 Features

👤 User Authentication – Register, login, and logout securely

🏡 Create Listings – Add new listings with title, price, image, and description

🖼️ Upload Images – Images are stored via Cloudinary

🗺️ Map Integration – Interactive location maps using Mapbox

✏️ Edit / Delete Listings – Full CRUD functionality

💬 Add Reviews – Users can leave feedback and ratings

🌗 Dark / Light Mode – Toggle between themes

📱 Responsive UI – Optimized for desktop (mobile in progress)

⚙️ Tech Stack
Category	Technologies
Frontend	HTML, CSS, EJS, Bootstrap, Font Awesome
Backend	Node.js, Express.js
Database	MongoDB (Mongoose)
Authentication	Passport.js
Cloud Storage	Cloudinary
Maps	Mapbox API
Version Control	Git & GitHub
💡 How to Use

Clone this repository

git clone https://github.com/yourusername/wanderlust.git
cd wanderlust


Install dependencies

npm install


Create a .env file in the root directory and add:

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_KEY=your_api_key
CLOUDINARY_SECRET=your_api_secret
MAP_TOKEN=your_mapbox_token
ATLASDB_URL=your_mongo_connection_url
SESSION_SECRET=anysecret


Run the app

node app.js


or (recommended)

nodemon app.js


Open in browser

http://localhost:8080

🎯 Best Experience

Use Day Mode ☀️ on a Laptop/Desktop 💻 for the best viewing experience

Dark Mode and mobile responsiveness are under refinement

Search and filter icons are currently static (for demonstration) 

Future Improvements

Enable functional search and category filters

Improve mobile responsiveness

Add user profile and favorites

Include email verification & password reset  

🌐 Live Demo https://wanderlust-1-8bri.onrender.com

🏁 Author : K CHANDRA SHEKHAR 
Gmail : ck3911283@gmail.com
Linkedin: https://www.linkedin.com/in/shekhar20/
