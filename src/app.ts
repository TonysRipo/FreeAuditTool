import express from 'express';
import bodyParser from 'body-parser';
import workpaperRoutes from './routes/workpaperRoutes';
import evidenceRoutes from './routes/evidenceRoutes';
import issueRoutes from './routes/issueRoutes';
import auditUniverseRoutes from './routes/auditUniverseRoutes';
import { connectToDatabase } from './config/database';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database connection
connectToDatabase();

// Routes
app.use('/api/workpapers', workpaperRoutes);
app.use('/api/evidence', evidenceRoutes);
app.use('/api/issues', issueRoutes);
app.use('/api/audit-universe', auditUniverseRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});