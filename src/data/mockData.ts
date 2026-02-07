export interface Course {
    id: number;
    title: string;
    description: string;
    tags: string[];
    views: number;
    lessons: number;
    duration: string;
    status: 'published' | 'draft' | 'archived';
    lastUpdated: string;
    author: string;
    videoLink?: string;
}

export const mockCourses: Course[] = [
    {
        id: 1,
        title: 'Introduction to React',
        description: 'Learn the basics of React, including components, props, and state.',
        tags: ['Frontend', 'JavaScript'],
        views: 1250,
        lessons: 24,
        duration: '8h 30m',
        status: 'published',
        lastUpdated: '2 hours ago',
        author: 'Sarah Jenkins'
    },
    {
        id: 2,
        title: 'Advanced TypeScript',
        description: 'Master advanced TypeScript concepts like generics, decorators, and utility types.',
        tags: ['Typescript', 'Programming'],
        views: 890,
        lessons: 18,
        duration: '6h 15m',
        status: 'draft',
        lastUpdated: '5 mins ago',
        author: 'Mike Chen'
    },
    {
        id: 3,
        title: 'Node.js Fundamentals',
        description: 'Build scalable network applications with Node.js.',
        tags: ['Backend', 'JavaScript'],
        views: 2100,
        lessons: 32,
        duration: '12h 45m',
        status: 'published',
        lastUpdated: '1 day ago',
        author: 'Sarah Jenkins'
    },
    {
        id: 4,
        title: 'UI/UX Design Principles',
        description: 'Fundamental principles of creating user-friendly interfaces.',
        tags: ['Design', 'UI/UX'],
        views: 450,
        lessons: 15,
        duration: '5h 20m',
        status: 'archived',
        lastUpdated: '1 week ago',
        author: 'Jessica Lee'
    },
    {
        id: 5,
        title: 'Next.js 14 Masterclass',
        description: 'Complete guide to building full-stack apps with Next.js 14.',
        tags: ['Frontend', 'React', 'Next.js'],
        views: 3200,
        lessons: 45,
        duration: '14h 20m',
        status: 'published',
        lastUpdated: 'Just now',
        author: 'Mike Chen'
    },
    {
        id: 6,
        title: 'Python for Data Science',
        description: 'Analyze data with Python, Pandas, and NumPy.',
        tags: ['Python', 'Data Science'],
        views: 1500,
        lessons: 28,
        duration: '10h 10m',
        status: 'published',
        lastUpdated: '3 days ago',
        author: 'David Kim'
    }
];

export const mockInstructors = [
    { id: 1, name: 'Sarah Jenkins', expertise: 'Web Development', courses: 12 },
    { id: 2, name: 'Mike Chen', expertise: 'Data Science', courses: 8 },
    { id: 3, name: 'Jessica Lee', expertise: 'UI/UX Design', courses: 15 },
    { id: 4, name: 'David Kim', expertise: 'Mobile Development', courses: 10 },
    { id: 5, name: 'Dr. Emily White', expertise: 'Machine Learning', courses: 6 }
];
