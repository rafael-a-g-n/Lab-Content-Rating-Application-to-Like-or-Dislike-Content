# Content Rating Application

This project is a simple React application that allows users to like or dislike content. It demonstrates basic state management and event handling in a React component.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Like/Dislike Functionality**: Users can click "Like" or "Dislike" buttons to rate the content.
- **Real-time Rating Count**: The number of likes, dislikes, and total ratings are updated instantly.
- **Simple UI**: A straightforward user interface for content interaction.

## Technologies Used

- [React](https://react.dev/) - A JavaScript library for building user interfaces.
- [Vite](https://vitejs.dev/) - A fast build tool that provides a lightning-fast development experience.
- [JavaScript (ES6+)](#)
- [CSS](#)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/en/download/) (which includes npm)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/rafael-a-g-n/Lab-Content-Rating-Application-to-Like-or-Dislike-Content.git
   cd Lab-Content-Rating-Application-to-Like-or-Dislike-Content
   ```

2. **Install NPM packages:**

   ```bash
   npm install
   ```

### Running the Application

To run the application in development mode:

```bash
npm run dev
```

This will start the Vite development server, and you can view the application in your browser, usually at `http://localhost:5173`.

To build the application for production:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
.
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── Components/
│   │   ├── ContentRating.css
│   │   └── ContentRating.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .eslintrc.cjs
├── .gitignore
├── index.html
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

- `src/main.jsx`: The entry point of the React application.
- `src/App.jsx`: The main application component that renders `ContentRating`.
- `src/Components/ContentRating.jsx`: The core component implementing the like/dislike functionality.
- `src/Components/ContentRating.css`: Styles for the `ContentRating` component.
- `public/`: Contains static assets.

## Usage

Simply open the application in your browser. You will see a block of text and two buttons: "Like" and "Dislike". Click these buttons to increment the respective counters and the total ratings.

## Contributing

Contributions are welcome! If you have suggestions for improvements or new features, please feel free to open an issue or submit a pull request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
