# Deno TypeScript API with FastAPI-style Documentation

A REST API built with Deno and Oak framework, featuring automatic OpenAPI/Swagger documentation similar to Python's FastAPI.

## Features

- 🦕 **Deno Runtime**: Modern JavaScript/TypeScript runtime
- 🌲 **Oak Framework**: Middleware framework for Deno
- 📚 **OpenAPI/Swagger UI**: Interactive API documentation
- 🔒 **TypeScript**: Full type safety
- 🎯 **CRUD Operations**: Complete user management API
- 🚀 **FastAPI-style Docs**: Beautiful `/docs` endpoint

## Project Structure

```
api/
├── main.ts              # Server entry point
├── deps.ts              # Dependency management
├── deno.json            # Deno configuration
├── routes/              # Route definitions
│   ├── index.ts         # Root routes
│   └── users.ts         # User routes
├── controllers/         # Business logic
│   └── users.ts         # User controller
├── types/               # TypeScript types
│   └── user.ts          # User interfaces
└── openapi/             # OpenAPI/Swagger
    ├── spec.ts          # OpenAPI specification
    └── swagger-ui.ts    # Swagger UI integration
```

## Prerequisites

- Deno 1.37 or higher

## Installation

1. Make sure Deno is installed:
```bash
deno --version
```

2. If Deno is not in your PATH, add it:
```bash
export PATH="$HOME/.deno/bin:$PATH"
```

## Running the Server

### Method 1: Using Deno Tasks (Recommended)
```bash
cd api
deno task start
```

### Method 2: Direct Run
```bash
cd api
deno run --allow-net --allow-read main.ts
```

### Method 3: Development Mode with Auto-reload
```bash
cd api
deno task dev
```

## API Endpoints

### Documentation
- **Swagger UI**: http://localhost:8000/docs
- **OpenAPI Spec**: http://localhost:8000/openapi.json

### Root
- `GET /` - API information
- `GET /health` - Health check

### Users API
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user

## Example Usage

### Get all users
```bash
curl http://localhost:8000/api/users
```

### Create a new user
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "age": 30}'
```

### Get a specific user
```bash
curl http://localhost:8000/api/users/1
```

### Update a user
```bash
curl -X PUT http://localhost:8000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe", "age": 31}'
```

### Delete a user
```bash
curl -X DELETE http://localhost:8000/api/users/1
```

## Interactive Documentation

Visit http://localhost:8000/docs to access the Swagger UI interface where you can:
- View all API endpoints
- See request/response schemas
- Try out API calls directly from the browser
- Download the OpenAPI specification

This is similar to FastAPI's automatic documentation feature!

## Development

### Adding New Routes

1. Create a new router file in `routes/`
2. Define your routes using Oak's Router
3. Import and register the router in `main.ts`

### Adding to OpenAPI Documentation

Update `openapi/spec.ts` with your new endpoints:
- Add path definitions
- Define request/response schemas
- Add descriptions and examples

### TypeScript Types

Define your types in the `types/` directory for full type safety across your application.

## Configuration

Edit `deno.json` to:
- Add import maps
- Configure compiler options
- Define custom tasks

## Security

The API uses Deno's permission system:
- `--allow-net`: Network access for the server
- `--allow-read`: Read access for serving files

Add more permissions as needed for your use case.

## Notes

- The current implementation uses an in-memory database for demo purposes
- In production, replace with a proper database (PostgreSQL, MongoDB, etc.)
- CORS is currently set to allow all origins for development

## Comparison with FastAPI

| Feature | FastAPI (Python) | This Project (Deno) |
|---------|-----------------|---------------------|
| Auto Documentation | ✅ | ✅ |
| OpenAPI/Swagger | ✅ | ✅ |
| Type Safety | ✅ (Pydantic) | ✅ (TypeScript) |
| Modern Runtime | Python | Deno |
| Async Support | ✅ | ✅ |
| Interactive Docs | ✅ /docs | ✅ /docs |

## License

MIT

