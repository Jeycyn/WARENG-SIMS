import { Request, Response, NextFunction } from 'express';
import { z, ZodError } from 'zod';

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Please provide a valid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters long'),
  }),
});

export const validate = (schema: z.AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          message: 'Validation Error',
          errors: error.errors.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
          })),
        });
      }
      next(error);
    }
  };
};

// Add these exports at the bottom of your src/middleware/validation.ts file
export const updateHomepageSchema = z.object({
  body: z.object({
    heroTitle: z.string().min(3, 'Hero title must be at least 3 characters long'),
    heroSubtitle: z.string().optional(),
    heroDescription: z.string().optional(),
    welcomeMessage: z.string().optional(),
    featuredVideo: z.string().url('Featured video must be a valid URL').optional().or(z.literal('')),
  }),
});

export const updateAboutSchoolSchema = z.object({
  body: z.object({
    history: z.string().optional(),
    vision: z.string().optional(),
    mission: z.string().optional(),
    principalMessage: z.string().optional(),
    principalName: z.string().optional(),
  }),
});

// Add these exports at the bottom of your src/middleware/validation.ts file
export const createDepartmentSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Department name must be at least 2 characters long'),
    description: z.string().optional(),
    headOfDepartment: z.string().optional(),
    displayOrder: z.preprocess((val) => Number(val), z.number().default(0)),
  }),
});

export const createHouseSchema = z.object({
  body: z.object({
    houseName: z.string().min(2, 'House name must be at least 2 characters long'),
    houseColor: z.string().optional(),
    houseDescription: z.string().optional(),
    housePatron: z.string().optional(),
  }),
});

// Add these exports at the bottom of your src/middleware/validation.ts file
export const createAdmissionApplicationSchema = z.object({
  body: z.object({
    firstName: z.string().min(2, 'First name is required'),
    lastName: z.string().min(2, 'Last name is required'),
    gender: z.string().min(1, 'Gender choice is required'),
    dateOfBirth: z.string().transform((str) => new Date(str)),
    kcpeIndex: z.string().optional().nullable(),
    kcpeMarks: z.preprocess((val) => (val ? Number(val) : null), z.number().nullable().optional()),
    parentName: z.string().min(2, 'Parent or guardian name is required'),
    parentPhone: z.string().min(7, 'A valid contact phone number is required'),
    parentEmail: z.string().email('Please provide a valid parent email address').optional().or(z.literal('')),
    address: z.string().optional().nullable(),
    county: z.string().optional().nullable(),
    formerSchool: z.string().optional().nullable(),
  }),
});

export const updateAdmissionStatusSchema = z.object({
  body: z.object({
    status: z.enum(['Pending', 'Approved', 'Rejected'], { message: 'Invalid status provided' }),
    remarks: z.string().optional(),
  }),
});

export const createNewsSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Title must be at least 3 characters long'),
    content: z.string().min(10, 'Content must be descriptive'),
    category: z.string().default('General'),
    isFeatured: z.preprocess((val) => val === 'true' || val === true, z.boolean().default(false)),
  }),
});

export const createEventSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Event title is required'),
    description: z.string().min(5, 'Event description is required'),
    eventDate: z.string().transform((str) => new Date(str)),
    location: z.string().min(2, 'Location details are required'),
  }),
});

export const createAnnouncementSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Announcement title is required'),
    content: z.string().min(5, 'Content body is required'),
    priority: z.enum(['Low', 'Medium', 'High']).default('Medium'),
    expiresAt: z.string().optional().transform((str) => str ? new Date(str) : null),
  }),
});

export const createPublicationSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Title must be at least 3 characters long'),
    description: z.string().optional(),
    type: z.enum(['Newsletter', 'Magazine'], { message: 'Type must be either Newsletter or Magazine' }),
    issueDate: z.string().transform((str) => new Date(str)),
    volume: z.string().optional(),
  }),
});

export const registerAlumniSchema = z.object({
  body: z.object({
    fullName: z.string().min(3, 'Full name is required'),
    email: z.string().email('Please provide a valid email address'),
    phone: z.string().min(7, 'A valid contact phone number is required'),
    graduationYear: z.preprocess((val) => Number(val), z.number().min(1900).max(new Date().getFullYear())),
    currentOccupation: z.string().optional().nullable(),
    location: z.string().optional().nullable(),
    linkedinUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  }),
});

export const verifyAlumniSchema = z.object({
  body: z.object({
    isVerified: z.preprocess((val) => val === 'true' || val === true, z.boolean()),
  }),
});


export const createLeaderSchema = z.object({
  body: z.object({
    name: z.string().min(3, 'Leader name is required'),
    position: z.string().min(2, 'Leadership title/position is required'),
    message: z.string().optional(),
    academicYear: z.string().min(4, 'Academic year term is required (e.g., 2026/2027)'),
  }),
});

export const createAchievementSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Achievement title is required'),
    description: z.string().min(5, 'Description is required'),
    awardDate: z.string().optional().transform((str) => str ? new Date(str) : null),
  }),
});

export const createGallerySchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Media title must be at least 3 characters long'),
    albumName: z.string().default('General'),
    mediaType: z.enum(['Image', 'Video'], { message: 'MediaType must be either Image or Video' }),
    videoUrl: z.string().url('Must be a valid video stream URL').optional().or(z.literal('')),
  }),
});

export const createClubSchema = z.object({
  body: z.object({
    clubName: z.string().min(2, 'Club name must be at least 2 characters long'),
    description: z.string().optional(),
    patron: z.string().optional(),
    meetingDay: z.string().optional(),
  }),
});

export const createSportSchema = z.object({
  body: z.object({
    sportName: z.string().min(2, 'Sport name must be at least 2 characters long'),
    description: z.string().optional(),
    coach: z.string().optional(),
  }),
});

export const createOutreachSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Outreach program title must be at least 3 characters long'),
    description: z.string().min(10, 'A clear program description is required'),
    activityDate: z.string().transform((str) => new Date(str)),
    impactMetric: z.string().optional(), // e.g., "150 Trees Planted", "500 Families Assisted"
  }),
});

export const createInquirySchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters long'),
    email: z.string().email('Please provide a valid email address'),
    phone: z.string().optional().nullable(),
    subject: z.string().min(3, 'Subject must be at least 3 characters long'),
    message: z.string().min(10, 'Message body must be at least 10 characters long'),
  }),
});

export const updateFooterSchema = z.object({
  body: z.object({
    officeAddress: z.string().min(5, 'Office address is required'),
    primaryPhone: z.string().min(5, 'Primary helpline number is required'),
    secondaryPhone: z.string().optional().nullable(),
    contactEmail: z.string().email('Provide a valid contact email address'),
    facebookUrl: z.string().url().optional().or(z.literal('')),
    twitterUrl: z.string().url().optional().or(z.literal('')),
    instagramUrl: z.string().url().optional().or(z.literal('')),
    linkedinUrl: z.string().url().optional().or(z.literal('')),
    copyrightText: z.string().min(3, 'Copyright string text is required'),
  }),
});