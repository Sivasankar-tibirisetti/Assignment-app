# Assignment

## Setup

### Backend
1. `cd backend`
2. `cp .env.example .env` and edit `.env` (set `MONGO_URI`, `JWT_SECRET`)

## `.env`:
 # use local mongoDB(installed locally)  - `MONGO_URI=mongodb://127.0.0.1:27017/assignmentdb

 # OR use MongoDB Atlas (cloud)
           - `MONGO_URI=mongodb+srv://SivaSankarTibirisetti:Sivasankar%40%232003@my-cluster.rwix1il.mongodb.net/assignmentdb?retryWrites=true&w=majority` 
     
    JWT_SECRET=supersecret123
    PORT=5001
        


3. `npm install`
4. `npm run dev` or `npm start`

Server will run at `http://localhost:5001` by default.

### Frontend
1. `cd frontend`
2. `npm install`
3. Create `.env` if you want to set `REACT_APP_API_URL` (default `http://localhost:5001/api`)
4. `npm start`

Frontend (CRA) will run at `http://localhost:3000` (or the next available port if 3000 is in use).


## API Endpoints
- `POST /api/auth/signup` — { name, email, password } → { token, user }
- `POST /api/auth/login` — { email, password } → { token, user }
- `GET /api/profile` — (Authorization: Bearer token) → user
- `PUT /api/profile` — (Authorization: Bearer token) → updated user
- `GET /api/tasks` — get tasks for logged-in user
- `POST /api/tasks` — create task { title, description }
- `PUT /api/tasks/:id` — update task { title, description, completed }
- `DELETE /api/tasks/:id` — delete task

---

## Notes
- JWT token is stored in `localStorage` for simplicity (suitable for demo; use httpOnly secure cookies in production).  
- Passwords are hashed using `bcryptjs`.  
- MongoDB connection string is configured in `.env` as `MONGO_URI`.  
- Frontend and backend are separated for easy scaling and deployment. 

## Deliverables
1. **Frontend + Backend** hosted in GitHub 
2. **JWT Authentication** - signup, login, logout  
3. **Dashboard with CRUD operations** on tasks  
4. **API Documentation** - see endpoints above 
5. **Scaling Note** - frontend & backend separated, easy deployment; can use Vercel/Netlify + MongoDB Atlas + Docker for production 

6. **Postman Collection** → included in repo as `postman_collection.json`
