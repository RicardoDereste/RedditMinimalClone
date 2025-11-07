# 🚀 Reddit Minimal Clone (Client-Side)

## Project Overview

This project is a simplified, client-side application designed to mimic core functionalities of Reddit, allowing users to view and interact with posts and comments from the public Reddit API. It serves as a comprehensive demonstration of state management using **React and Redux Toolkit**.

### Author

Ricardo Dereste

---

## ✨ Features

The application fulfills all project requirements, providing a seamless and data-driven user experience across various devices.

### Core Functionality

- **Initial Data View:** Users see posts from a default subreddit (`r/pics`) upon first visit.
- **Subreddit Filtering:** Users can filter the data by selecting predefined subreddit categories.
- **Search Functionality:** Users can search posts by title using a dynamic search bar, with results filtered locally using **Redux `createSelector`**.
- **Detailed View (Comments):** Users can toggle comments on any post to load detailed comment data asynchronously.
- **Markdown Rendering:** Post bodies and comments are rendered correctly using `react-markdown`.
- **Responsive Design:** The application is accessible and functional on any device, from desktop to mobile.

### State & Error Handling

- **Cohesive Error States:** Clear visual feedback is provided for API failures, network issues, and successful recovery.
- **Loading Indicators:** Custom `PostLoading` components (skeletons) provide clear feedback during data fetching.
- **Rate Limit Handling:** Robust `try/catch` logic handles API rate limit errors gracefully, providing a user-friendly error state.

---

## 🛠️ Technologies Used

| Category               | Technology                    | Purpose                                                                                 |
| :--------------------- | :---------------------------- | :-------------------------------------------------------------------------------------- |
| **Frontend**           | **React** (Hooks, Components) | Building the user interface and component architecture.                                 |
| **State Management**   | **Redux Toolkit**             | Centralized, predictable state container (handling posts, search, loading, and errors). |
| **Asynchronous Logic** | **Redux Thunk**               | Middleware for handling side effects and API calls (`fetchPosts`, `fetchComments`).     |
| **Build Tool**         | **Vite**                      | Fast development server and asset bundling.                                             |
| **API Proxy**          | **Vite Proxy**                | Configured to resolve **CORS** issues by proxying requests.                             |
| **Markdown**           | **`react-markdown`**          | Displaying rich text content from Reddit API comments.                                  |

---

## 📝 Setup and Installation

Follow these steps to get the project running locally.

### Prerequisites

- Node.js (LTS recommended)
- npm or Yarn

### Installation Steps

1.  **Clone the repository:**

    ```bash
    git clone [YOUR GITHUB REPOSITORY URL]
    cd [PROJECT FOLDER NAME]
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Start the Development Server:**
    The server configuration handles the API proxy (using `/api`) automatically.

    ```bash
    npm run dev
    # or
    yarn dev
    ```

The application will be accessible at the URL provided by Vite (e.g., `http://localhost:5173`).

---

## 🖼️ Wireframes

**(Replace these placeholders with links/images of your actual design sketches or digital wireframes.)**

- [Link or Image of Main Feed Wireframe]
- [Link or Image of Mobile View Wireframe]
- [Link or Image of Search Results/Error State Wireframe]

---

## 🔮 Future Work

The following enhancements are considered for future development:

- **Custom Subreddits:** Allow users to search and add any subreddit.
- **Post Modals:** Implement a detailed view modal instead of inline comment expansion.
- **Infinite Scrolling:** Optimize performance by loading posts in batches as the user scrolls.
- **Testing:** Implement unit tests for Redux reducers/selectors and end-to-end tests for key user flows.
- **Theming:** Add support for light/dark mode.
