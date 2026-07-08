import express, { Application } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { env } from './config/env';
import { errorHandler } from './middleware/error';

// Import newly compiled feature module routes
import adminRoutes from './routes/admin.routes';
import homepageRoutes from './routes/homepage.routes';
import aboutRoutes from './routes/about.routes';
import departmentRoutes from './routes/department.routes';
import housesRoutes from './routes/houses.routes';
import admissionRoutes from './routes/admissions.routes';
import newsRoutes from './routes/news.routes';
import eventsRoutes from './routes/events.routes';
import announcementsRoutes from './routes/announcements.routes';
import publicationRoutes from './routes/publication.routes';
import alumniRoutes from './routes/alumni.routes';
import leadershipRoutes from './routes/leadership.routes';
import achievementRoutes from './routes/achievement.routes';
import galleryRoutes from './routes/gallery.routes';
import clubsRoutes from './routes/clubs.routes';
import sportsRoutes from './routes/sports.routes';
import outreachRoutes from './routes/outreach.routes';
import communicationRoutes from './routes/communication.routes';

const app: Application = express();

// Global Middleware Configs
app.use('/api/v1/comms', communicationRoutes);
app.use('/api/v1/outreach', outreachRoutes);
app.use('/api/v1/clubs', clubsRoutes);
app.use('/api/v1/sports', sportsRoutes);
app.use('/api/v1/gallery', galleryRoutes);
app.use('/api/v1/leadership', leadershipRoutes);
app.use('/api/v1/achievements', achievementRoutes);
app.use('/api/v1/alumni', alumniRoutes);
app.use('/api/v1/publications', publicationRoutes);
app.use('/api/v1/news', newsRoutes);
app.use('/api/v1/events', eventsRoutes);
app.use('/api/v1/announcements', announcementsRoutes);
app.use('/api/v1/admissions', admissionRoutes);
app.use('/api/v1/departments', departmentRoutes);
app.use('/api/v1/houses', housesRoutes);

app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/homepage', homepageRoutes);
app.use('/api/v1/about', aboutRoutes);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


if (env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Serve uploaded static folders contextually
app.use('/uploads', express.static(env.UPLOAD_DIR));

// === MOUNTING APP ROUTES ===
app.use('/api/v1/admin', adminRoutes);

// Base System Error Interceptor
app.use(errorHandler);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    application: "WARENG School Information Management System",
    version: "1.0.0",
    environment: env.NODE_ENV,
    message: "Backend is operational 🚀",
  });
});
export default app;