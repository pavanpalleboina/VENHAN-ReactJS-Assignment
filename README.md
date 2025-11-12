Dynamic Diagram Flow using React Flow
Project Overview
This project is a React application that dynamically renders interactive diagram flows using the React Flow library. The diagram displays nodes and edges based on input metadata, supporting dynamic addition, editing, and deletion of nodes and edges. A sidebar UI enables user interaction for managing diagram elements. The application is responsive and suitable for various screen sizes.

Features
Dynamic rendering of diagrams from JSON metadata specifying nodes and edges.

Full CRUD (Create, Read, Update, Delete) operations on nodes and edges via intuitive UI.

Draggable nodes and connectable edges for interactive diagram editing.

Responsive layout with sidebar controls and full viewport graph display.

State management using React hooks for consistent and performant updates.

Getting Started
Prerequisites
Node.js installed (v14 or later recommended)

Package manager: npm or yarn

Installation
Clone this repository.

Run npm install or yarn to install dependencies.

Running the app
Run npm start or yarn start to launch the development server.

Open http://localhost:3000 (or provided URL) in your browser.

Project Structure
App.jsx - Main container and state management, renders React Flow and Sidebar components.

Sidebar.jsx - UI components for adding, editing, deleting nodes and edges.

metadata.json (sample) - Defines the node and edge metadata structure.

index.js / main.jsx - Bootstraps the React app.

Metadata JSON Structure Example
json
{
  "nodes": [
    {
      "id": "1",
      "type": "input",
      "position": { "x": 100, "y": 100 },
      "data": { "label": "Start Node" }
    },
    {
      "id": "2",
      "position": { "x": 300, "y": 100 },
      "data": { "label": "Next Node" }
    }
  ],
  "edges": [
    {
      "id": "e1-2",
      "source": "1",
      "target": "2",
      "animated": true
    }
  ]
}
Usage Instructions
Use the sidebar inputs to add or remove nodes and edges by specifying labels and IDs.

Drag nodes around the canvas to reposition them.

Connect nodes by dragging edges.

Changes to the diagram are reflected instantly on the display.

Technologies
React 18+

React Flow library for graph rendering and interactions

CSS Flexbox for responsive layouts

JavaScript ES6+ with React Hooks

Notes
The app properly handles container sizing for React Flow by setting full viewport height and width.

Dynamic updates utilize APIs like applyNodeChanges, applyEdgeChanges, and addEdge for state consistency.

The application architecture separates concerns between UI controls and the rendering canvas.

References
React Flow Documentation

React Official Documentation