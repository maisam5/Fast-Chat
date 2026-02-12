💻 Frontend (Client-side)
Dynamic Chat Interface: A sleek UI built with React and Tailwind CSS for a premium user experience.

Real-time Interaction: Integrated with Socket.io-client to ensure messages and online statuses update instantly without refreshing.

Centralized State: Uses React Context API to manage user sessions and chat data globally, ensuring data consistency across components.

Responsive Media Gallery: A dedicated sidebar to view shared images, featuring a responsive grid and image preview functionality.

Secure Routing: Implementation of protected routes to ensure only authenticated users can access the chat dashboard.


⚙️ Backend (Server-side)


Real-time Engine: Built with Node.js and Socket.io to handle bi-directional communication and event-driven updates.

Scalable Database: Uses MongoDB and Mongoose to store user profiles, credentials, and persistent chat history.

JWT Authentication: Secure user authentication using JSON Web Tokens for stateless session management.

Secure Password Hashing: Uses Bcrypt.js to hash and salt user passwords before storing them in the database.

RESTful API Design: Clean and structured API endpoints for user registration, login, and fetching message history.