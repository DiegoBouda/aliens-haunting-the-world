# 520-Project-Tsoi-Bouda-Daswani

## Aliens Haunting the World

### Description
A web app that visualizes alien sightings and haunted locations across the United States to explore potential correlations - attempting to prove that aliens may already be among us.

### Goal
To build an interactive data visualization combining UFO and paranormal activity reports using React, Express, and MongoDB.

---

## Project Structure

```
/
├── server/          # Express backend (API + MongoDB connection + tests) 
├── client/          # React frontend
├── planning/        # Wireframes and design assets
├── docs/            # Documents (frontend design doc)
└── package.json     # Root scripts for setup and build
```
The server handles API requests and serves the built React app.
There are three package.json files - one in each of the root, client, and server directories.

---

## Wireframes

![Wireframes](./planning/wireframes.png)
![Wireframes](./planning/view1.png)
![Wireframes](./planning/view2.png)
![Wireframes](./planning/view3.png)

## UI Screenshots

![alt text](assets/home.png)
![alt text](assets/map.png)
![alt text](assets/chart.png)
![alt text](assets/correlation.png)
![alt text](assets/about.png)

---

## Setup Instructions
### 1. Clone the Repository
```bash
git clone <repo_url>
cd 520-Project-Tsoi-Bouda-Daswani
```

### 2. Install Dependencies
From the root, client and server (3 times):
```bash
npm install
```

Then build the React app:
```bash
npm run build
```

### 3. Environment Variables
Create a .env file in the server/ directory with:
``` bash
ATLAS_URI_DEV="enter_your_mongo_uri_here"
DB_NAME=proj
UFO_COLLECTION=ufo
HAUNTED_COLLECTION=haunted
```

### 4. Run the App
#### Option A: Client Only
```bash
cd hauntedAliens
npm run dev
```

#### Option B: Server Only
```bash
cd server
npm run dev
```

#### Option C: Full App
From the root:
```bash
npm build
npm start
```

---

## Attributions

### Data Sources

#### Haunted Places Dataset
https://www.kaggle.com/datasets/sujaykapadnis/haunted-places
- Locations of haunted places across the US
- Has coordinates, descriptions, and other location info

#### UFO Sightings Dataset
https://www.kaggle.com/datasets/NUFORC/ufo-sightings
- Database of UFO sighting reports
- Includes dates, locations, and what people saw

### Libraries & Tools
- React + Vite
- Chart.js
- Express + Node.js
- MongoDB
- Leaflet (interactive maps)
- dotenv (environment management)