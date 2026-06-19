# Trello Clone

A Trello-inspired task management application built with **React.js**, **Vite**, **Tailwind CSS**, **Ant Design**, and the **Trello REST API**. The application allows users to manage boards, lists, cards, and checklists while synchronizing data with Trello.


## Features

- Create and view boards
- Create and delete lists
- Create and delete cards
- Add and remove checklists
- Add and remove checklist items
- Mark checklist items as complete/incomplete
- Automatic checklist progress tracking
- Responsive UI
- Real-time synchronization with the Trello API


## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- Ant Design

### API
- Axios
- Trello REST API

### Routing
- React Router DOM


## Application Flow

### 1. Boards Page

- Fetches all boards from the Trello API.
- Displays all available boards.
- Allows users to create a new board.
- Clicking a board navigates to its details page.

### 2. Board Details Page

Displays all lists belonging to the selected board.

Users can:

- Create a new list
- Delete a list
- View cards inside each list
- Add cards
- Delete cards
- Open a checklist for any card

### 3. Checklist Modal

Each card supports multiple checklists.

Users can:

- Create checklists
- Delete checklists
- Add checklist items
- Delete checklist items
- Mark items as completed
- View checklist completion progress


## 🔑 Environment Variables

Create a `.env` file in the project root.

Inside env
VITE_TRELLO_API_KEY=YOUR_API_KEY
VITE_TRELLO_TOKEN=YOUR_TOKEN

Replace the values with your Trello API credentials.
