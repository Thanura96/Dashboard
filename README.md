# Apparel Training Dashboard

A comprehensive training management dashboard built with Next.js 14, TypeScript, Prisma, and PostgreSQL. This dashboard provides insights into training programs, user progress, and performance metrics for apparel industry training, matching the design specifications from your requirements.

## Features

- 📊 **Real-time Dashboard**: Key metrics and performance indicators matching your design
- 📈 **Interactive Charts**: Training trends by plant, monthly score improvements, and employee distribution
- 👥 **Employee Management**: Track employee progress and completion rates across plants
- 🎯 **Program Analytics**: Monitor training program effectiveness with detailed metrics
- 🔍 **Advanced Filtering**: Filter by Plant, Employee, Training type, and completion status
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- 🔄 **Real-time Updates**: Live data from PostgreSQL database

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Database Schema

The dashboard uses your actual database schema with the following tables:

- **Instructors**: Training instructors with experience and ratings
- **Plants**: Manufacturing plants with employee counts and regions
- **Training**: Available training programs with difficulty levels
- **Employees**: Employee records with plant assignments and supervisors
- **TrainingSessions**: Training session records with dates and ratings
- **Attendance**: Employee attendance tracking for sessions
- **EmployeeTrainingResult**: Aggregated training results by employee
- **TrainingResult**: Normalized training results with pre/post scores
- **Feedback**: Training feedback and ratings

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database with your data
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/your_database_name?schema=public"
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Run database migrations (if needed)
   npm run db:migrate
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Dashboard Components

### Key Metrics Cards
- **Total Employees**: Count from Employee table
- **Total Trainings Conducted**: Count from TrainingSession table
- **Average Score Improvement**: Calculated from TrainingResult.improvement
- **Training Participation Rate**: Attendance records vs total employees

### Charts
- **Trainings by Plant**: Horizontal stacked bar chart showing training distribution
- **Monthly Score Improvement**: Line chart showing improvement trends over time
- **Employee Distribution by Plant**: Pie chart showing employee distribution

### Employee Trainings Table
- Employee ID, Plant, Training, Status, Pre-Score, Post-Score
- Filterable by plant, training type, and completion status
- Real-time status calculation based on scores

## API Endpoints

- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/trainings-by-plant` - Training distribution by plant
- `GET /api/dashboard/monthly-improvement` - Monthly score improvement trends
- `GET /api/dashboard/employee-distribution` - Employee distribution by plant
- `GET /api/dashboard/employee-trainings` - Employee training records with filtering

## Filtering and Search

The dashboard includes comprehensive filtering options:

- **Plant Filter**: Filter data by specific manufacturing plants
- **Employee Filter**: Filter by specific employee IDs
- **Training Filter**: Filter by training type (Clockwise Checking, Defect Checking, Measurement)
- **Completion Status**: Show only successfully completed trainings
- **Calendar Integration**: Ready for calendar view implementation

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── dashboard/          # Dashboard API endpoints
│   │       ├── stats/route.ts
│   │       ├── trainings-by-plant/route.ts
│   │       ├── monthly-improvement/route.ts
│   │       ├── employee-distribution/route.ts
│   │       └── employee-trainings/route.ts
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main dashboard page
├── components/
│   ├── ui/                     # shadcn/ui components
│   └── dashboard-charts.tsx    # Chart components
└── lib/
    ├── prisma.ts               # Prisma client
    └── utils.ts                # Utility functions
```

## Customization

### Adding New Charts
1. Create chart components in `src/components/dashboard-charts.tsx`
2. Add corresponding API endpoints in `src/app/api/dashboard/`
3. Import and use in `src/app/page.tsx`

### Adding New Metrics
1. Update the database schema in `prisma/schema.prisma` if needed
2. Create API endpoints in `src/app/api/dashboard/`
3. Add UI components to display the metrics

### Styling
The project uses Tailwind CSS with shadcn/ui components. You can customize:
- Colors in `tailwind.config.js`
- Component styles in individual component files
- Global styles in `src/app/globals.css`

## Database Connection

Make sure your PostgreSQL database contains the tables as defined in the Prisma schema. The dashboard will automatically connect to your database and display real-time data based on your actual records.

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the GitHub repository.