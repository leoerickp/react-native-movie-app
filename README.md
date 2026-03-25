# Movies App

A React Native application built with [Expo](https://expo.dev/) that displays information about movies. It securely fetches data from [The Movie Database (TMDB) API](https://www.themoviedb.org/) and follows a clean architecture pattern to ensure optimal maintainability, scalability, and separation of concerns.

## 🚀 Features

- **Movie Listings:** Browse current, popular, top-rated, and upcoming movies effortlessly.
- **Movie Details:** View detailed information about specific movies, including their cast and overview.
- **Clean Architecture:** Well-organized codebase cleanly divided into `core`, `infrastructure`, and `presentation` layers.
- **Modern Navigation:** Seamless transitions and deep linking capabilities through [Expo Router](https://docs.expo.dev/router/introduction/).
- **Smooth Animations:** Integrated with `react-native-reanimated` and `react-native-gesture-handler` for a premium user experience.
- **Type-Safe:** Written entirely in [TypeScript](https://www.typescriptlang.org/) for robust and error-free development.

## 🛠 Tech Stack

- **Framework:** React Native, Expo (v54), Expo Router (v6)
- **Language:** TypeScript
- **Networking:** Axios
- **Navigation:** React Navigation (Stack & Bottom Tabs) under the hood of Expo Router
- **Animations:** React Native Reanimated
- **Icons:** Expo Vector Icons
- **Data Source:** [TMDB API](https://developer.themoviedb.org/docs)

## 📂 Project Structure

This application implements a layered architecture to separate distinct responsibilities within the app:

- **`app/`**: Contains the file-based routing configuration and initial screen bindings used by Expo Router.
- **`presentation/`**: Home for UI-related code including Screens, Components, and custom React Hooks.
- **`core/`**: Houses the domain logic, entities (models), and use cases that define the business rules.
- **`infrastructure/`**: Handles the outside world interfaces, such as TMDB API calls, data transfer objects (DTOs), and mappers.
- **`config/`**: Manages application-wide configurations, constants, and environment variables.
- **`assets/`**: Static files like images, fonts, and splash screens.

## ⚙️ Prerequisites

Before you start, make sure you have the following installed on your machine:

- [Node.js](https://nodejs.org/en/) (v18 or newer recommended).
- `npm` or `yarn`.
- An active [TMDB Account](https://www.themoviedb.org/) and a generated API Key/Access Token.

## 🚦 Getting Started

1. **Install dependencies:**
   Make sure you are in the root directory of the project, then run:

   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   The app requires a TMDB API key to fetch data. Duplicate the template environment file:

   ```bash
   cp .env.template .env
   ```

   Open the `.env` file and provide your TMDB Access Token / API Key.

3. **Start the development server:**

   ```bash
   npx expo start
   ```

   Once the terminal prompts the Expo Dev Server options, you can:
   - Scan the QR code using the **Expo Go** app on your Android or iOS device.
   - Press **`a`** to launch on an Android Emulator.
   - Press **`i`** to launch on an iOS Simulator.
   - Press **`w`** to open in a web browser.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/expo/expo/issues) if you want to contribute to the Expo ecosystem itself.

## 📝 License

This project is licensed under the MIT License.

---

_Created with ❤️ using [React Native](https://reactnative.dev/) and [Expo](https://expo.dev/)._
