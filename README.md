# Prisma MongoDB Demo

This is a simple demo project showing how to use [Prisma ORM](https://www.prisma.io/) with a MongoDB database in a Node.js/TypeScript environment.

## Features

- MongoDB as the database
- Prisma ORM for type-safe database access
- User, Course, Purchase, and Admin models
- Example script to create a user

## Project Structure

```
prisma-mongo-demo/
├── prisma/
│   └── schema.prisma      # Prisma schema (models and datasource)
├── src/
│   └── index.ts           # Example usage of Prisma Client
├── package.json           # Project dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── README.md              # Project documentation
```

## Models

- **User**: Represents a user with email, password, and purchases.
- **Course**: Represents a course with title, description, price, image, and published status.
- **Purchase**: Join model for many-to-many relation between User and Course.
- **Admin**: Represents an admin user.

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up your MongoDB connection**

   - Create a `.env` file in the root:
     ```
     DATABASE_URL="mongodb+srv://<username>:<password>@<cluster-url>/<dbname>?retryWrites=true&w=majority"
     ```

3. **Generate Prisma Client**

   ```bash
   npx prisma generate
   ```

4. **Run the demo script**
   ```bash
   npm run dev
   ```

## Example Usage

The included `src/index.ts` demonstrates creating a user:

## Scripts

- `npm run dev` — Run the demo script with ts-node
- `npm run build` — Compile TypeScript to JavaScript
- `npm start` — Run the compiled JavaScript

## License

ISC
##MongoDb with prisma setup
