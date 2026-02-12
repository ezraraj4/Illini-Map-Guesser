# Client-side Only Architecture
This app is a single player Geoguessr-style game, with no backend. All game logic is run locally, with the help of the Google Maps JavaScript API.

## Architecture Diagram

![Architecture](architecture.png)


# Components

## Frontend

### Purposes
- Display interactive streetview and interactive map of random location
- Compute distance and control switching between game pages

### API Usage
- The frontend enerates a random location and calls the Google Maps JavaScript API to display the interactive streetview interface.
- The frontend also makes another call to the Google Maps JavaScript API in order to display an interactive map for the user to guess the location.
- There is no backend server, as the game is simple and designed to run locally.

### Languages/Libraries Used
- JavaScript, React, HTML and CSS languages were used to design the user interface.

### Contributors
Sam Lam, Peter Paik, Kevin Patel, Ezra Raj

## Google Maps JavaScript API

### Purpose
- Display interactive streetview and interactive map of random location
- Interactive streetview has zoom, click-to-move and drag-to-rotate functionality
- Interactive map has zoom, drag-to-move and pin dropping functionality