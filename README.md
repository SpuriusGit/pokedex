# Pokédex

A React Native Pokédex app built with Expo. Browse the original 151 Pokémon, search by name or number, and tap any card to see full details.

## Features

- Grid view of the first 151 Pokémon with sprites, names, and numbers
- Search by name or Pokédex number (e.g. `25`, `025`, or `pikachu`)
- Detail modal with:
  - Official artwork
  - Type badges with type-themed background color
  - Height, weight, and base XP
  - Abilities (hidden abilities marked separately)
  - Base stats with color-coded progress bars
- Powered by [PokéAPI](https://pokeapi.co/) — no API key required

## Tech Stack

- [Expo](https://expo.dev/) SDK 55
- [React Native](https://reactnative.dev/) 0.83
- [NativeWind](https://www.nativewind.dev/) v4 (Tailwind CSS for React Native)
- [@react-native-async-storage/async-storage](https://react-native-async-storage.github.io/async-storage/)

## Getting Started

**Prerequisites:** Node.js 18+, the [Expo Go](https://expo.dev/go) app on your phone.

```bash
# Install dependencies
npm install

# Start the dev server
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Project Structure

```
├── App.js                  # Root component — list, search, state
├── components/
│   ├── PokemonCard.js      # Grid card (sprite + name + number)
│   ├── DetailModal.js      # Slide-up detail sheet
│   └── StatBar.js          # Animated base-stat row
├── constants/
│   ├── typeColors.js       # Hex colors keyed by Pokémon type
│   └── statLabels.js       # Short display labels for stat names
└── utils/
    └── pokemon.js          # URL parsing, sprite URL, capitalize helpers
```

## Scripts

| Command | Description |
|---|---|
| `npx expo start` | Start Metro bundler (Expo Go) |
| `npx expo start --android` | Open on connected Android device/emulator |
| `npx expo start --ios` | Open on iOS simulator (macOS only) |
| `npx expo start --web` | Open in browser |