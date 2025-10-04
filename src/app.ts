import express from 'express';
import userRoutes from './routes/user.routes.js';
import authRoutes from './routes/auth.routes.js';
import {sequelize} from "./models/index.js";
import {errorHandler, jsonErrorHandler} from "./middleware/error.middleware.js";
import {authenticate} from "./middleware/auth.middleware.js";

const app = express();

sequelize.sync({alter:true}).then(() => {
    console.log('Database & tables created!');
});

app.use(express.json());

app.use('/auth', authRoutes);

app.use(authenticate)
app.use('/api/users', userRoutes);

app.use(jsonErrorHandler);
app.use(errorHandler)


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));