# Frontend Components Design

---

## View 1 – USA Map of Haunted Places and UFO Sightings

### Description:
Interactive map showing all haunted places and UFO sightings across the U.S.
Goal: visualize spatial correlation. Haunted place markers are static; UFO markers update based on a timeline filter.

### Diagram:
```
App
 └── MapView
      ├── MapFilters
      │    └── DurationRange
      └── MapContainer
           ├── SightingsMarkers
           └── HauntedMarkers
```

### Data Flow:
App → MapView → filter updates local state → filtered UFO data fetched → markers re-render.

---

## View 2 – State Chart View

### Description:
Chart view showing aggregated counts per U.S. state.
User controls how many states appear or chooses to display all.

### Diagram:
```
App
 └── StateChartView
      ├── StateSelector
      └── ChartContainer
           ├── UFOChart (bar)
           └── HauntedChart (bar)
```

### Data Flow:
App → StateChartView → StateSelector updates selected states → filtered data fetched → charts update.

---

## View 3 – Correlation Explorer View

### Description:
Shows overlap between UFO sightings and haunted places.
User selects either a haunted place or a UFO sighting, sets a search radius, and sees all nearby matches.

### Diagram:
```
App
 └── CorrelationView
      ├── RadiusSlider
      └── CorrelationTable
           └── CorrelationRow (location + nearby match count)
```

### Data Flow:
App passes both datasets → user selects a base point (haunted place or sighting) and radius → CorrelationView computes proximity matches → results shown in CorrelationTable.