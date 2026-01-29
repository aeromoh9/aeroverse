# Aeroverse Project

This is a modern web application built with React, TypeScript, and Vite.

## Features
- **Frontend**: React with Tailwind CSS and Framer Motion for animations.
- **Backend**: Express server with tRPC for type-safe API communication.
- **Database**: Drizzle ORM with MySQL.
- **Authentication**: JWT-based authentication.
- **Integrations**: Resend for emails, AWS S3 for storage, and OpenAI for AI features.

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- pnpm (recommended) or npm/yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd aeroverse
   ```
2. Install dependencies:
   ```bash
   pnpm install
   ```

### Environment Variables
Create a `.env` file in the root directory and add the following variables:
```env
DATABASE_URL=your_mysql_database_url
JWT_SECRET=your_jwt_secret
RESEND_API_KEY=your_resend_api_key
OPENAI_API_KEY=your_openai_api_key
BUILT_IN_FORGE_API_KEY=your_forge_api_key
```

### Running the Project
- **Development Mode**:
  ```bash
  pnpm dev
  ```
- **Build for Production**:
  ```bash
  pnpm build
  ```
- **Start Production Server**:
  ```bash
  pnpm start
  ```

## License
This project is licensed under the MIT License.
