# RepraVet

An interactive web application for exploring veterinary respiratory anatomy and pathology across animal species[cite: 1].

## Features
- **Introductory Landing Page:** Welcoming entry view introducing the platform (`introPage.html`)[cite: 1].
- **Interactive Organ Orbit Ring:** Browse 11 respiratory organs in a dynamic orbital layout with pause-on-hover and direct navigation[cite: 1].
- **Detailed Pathology & Case Views:** Inspect organ details and individual cases covering species, pathogens, pathogenesis, macroscopic lesions, and microscopic lesions (`organ.html` & `organs.json`)[cite: 1].
- **REST API Endpoints:** Serves organ collections and individual organ records by slug or ID (`/api/organs`, `/api/organs/:slug`).

## Tech Stack
- **Backend:** Node.js, Express
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Data:** JSON (`data/organs.json`) & case image assets[cite: 1]
