# Fire Signal

A dashboard I built for the NASA Space Apps Challenge to explore satellite-detected fire hotspots and compare them across years.

[Open Fire Signal](https://nasa-hotspot-explorer.onrender.com/)

## Explore the hotspots

Fire Signal uses observations from NASA's Fire Information for Resource Management System (FIRMS). Filter the map by area, date, or sensor, or compare MODIS and Suomi-NPP VIIRS detections on maps that move together. The dashboard also plots daily activity and fire radiative power and lets you export data as CSV or JSON.

## Compare the same month across years

The historical view groups detections into hexagonal grid cells and counts how many cells had a detection each day. It adjusts for differences between sensors before ranking a month against the same calendar month in earlier years. The map uses Leaflet, and a Python and FastAPI backend processes and serves the archive.

[View Fire Signal on GitHub](https://github.com/Shadowtech1234/nasa-hotspot-explorer)
