# Project Title (1-3 words)
Aliens Haunting the World

## Data

### Haunted Places Dataset
https://www.kaggle.com/datasets/sujaykapadnis/haunted-places
- Locations of haunted places across the US
- Has coordinates, descriptions, and other location info

### UFO Sightings Dataset
https://www.kaggle.com/datasets/NUFORC/ufo-sightings
- Database of UFO sighting reports
- Includes dates, locations, and what people saw

**Why this data is interesting**: 

We can see if there are any patterns between where people report UFO sightings vs haunted places. Like, are certain states just more "paranormal" in general? Has one type of sighting become more common over time? It's a fun way to explore weird data and see if there are any surprising connections.

## API

### Endpoint 1: `/api/locations`
- **GET** request
- **Query params**: 
  - `type` - filter by ufo, haunted, or show both
  - `state` - optional state filter
  - `startDate` and `endDate` - optional date range
- **Returns**: Array of locations with coordinates, type, name, date, description
- Used to get the markers for the map

### Endpoint 2: `/api/statistics/regional`
- **GET** request
- **Query params**:
  - `groupBy` - group by state or region
- **Returns**: Counts of UFO vs haunted locations by area
- Used for the bar chart data

### Endpoint 3: `/api/correlation`
- **GET** request
- **Query params:**
  - `baseType` - either "haunted" or "ufo"
  - `baseId` - the selected location ID
  - `radius` - search radius in km or miles
- **Returns:** Array of nearby matches from the other dataset
- Used to populate the correlation table  

## Visualizations

### Map (View 1)
Interactive US map with pins for each location. Different colors/icons for UFOs vs haunted places. When there's a ton of markers in one area, they'll cluster together so it doesn't get messy.

Users can see which parts of the country have the most activity. Like where the UFO hotspots are? Are there more haunted places in a specific state or is it similar all over?

### Bar Chart (View 2)
Shows UFO vs haunted place counts side-by-side for each region. We'll add some funny captions like "Texas has way more UFO sightings than ghosts - aliens really like to dress up like CowBoys"

This helps people quickly compare which phenomenon is more common in different areas.

### Correlation Explorer (View 3)
Table showing overlaps between UFO sightings and haunted places. Users select either a haunted place or a UFO sighting, set a search radius, and see all nearby matches.  


## Views

### View 1: Map
- Full-width map as the main feature
- Click any marker to see details (name, date, description)
- Filter buttons to show just UFOs, just haunted places, or both
- Can sort by date or location
- Some text at the top explaining what you're looking at

### View 2: Bar Chart
- Animated bars comparing UFO vs haunted counts by region
- Can sort alphabetically, by count, or by the ratio between them
- Fun caption pointing out interesting stats
- Description text above the chart

### View 3: Correlation Explorer
- Table showing overlaps based on user-selected base location and radius
- Radius slider to adjust search area
- Each row shows a location and number of nearby matches
- Hover or click rows to see more info about matches

The page scrolls vertically - map at top, then bar chart, then timeline. Each section takes up most of the screen so you focus on one visualization at a time.


## Functionality

### Map stuff:
- Click markers to see info cards with details
- Zoom and pan around the map
- Toggle UFO/haunted filters on and off
- Sort markers by different criteria

### Bar chart stuff:
- Hover to see exact numbers
- Click a bar to maybe filter the map to that region (if we have time)
- Sort bars different ways
- Bars animate in when you scroll to them

### Correlation Explorer stuff:
- Select a base location (UFO or haunted)
- Set a search radius using slider
- Table updates to show all nearby matches
- Sort table by location name or number of matches
- Click to highlight corresponding markers on the map (optional)

### General stuff:
- Works on phones, tablets, and computers
- Smooth scrolling between sections
- Loading spinners when fetching data

## Features and Priorities

### Must have (core features):
1. Map with markers for both datasets
2. Basic filtering (show UFOs, haunted, or both)
3. Click markers to see details
4. Bar chart comparing regions
5. Correlation Explorer table with radius search
6. Works on mobile
7. Handles loading and errors properly

### Should have (if time allows):
1. Better filtering (by state, date range)
2. Sorting options everywhere
3. Marker clustering when there's too many in one spot
4. Nice animations
5. Interactive time selector on the timeline

### Nice to have (might cut):
1. Search bar to find specific places
2. Auto-generated "fun facts" about the data
3. Dark mode (for spooky vibes)
4. Share specific views via URL
5. Heatmap showing activity density

## Dependencies

**Leaflet.js** - for the map
- Easy to use, good docs, works great on mobile
- Free map tiles, easy to customize markers
- Perfect for what we need
- Also experienced with it from the assignment

**Chart.js** - for bar chart and timeline
- Straightforward to set up, looks good by default
- Has built-in animations which is nice
- Responsive without extra work