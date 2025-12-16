const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await prisma.message.deleteMany();
    await prisma.connection.deleteMany();
    await prisma.interest.deleteMany();
    await prisma.developerProfile.deleteMany();
    await prisma.project.deleteMany();
    await prisma.user.deleteMany();

    console.log('✅ Cleared existing data');

    // Create users (20 idea owners + 20 developers)
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Idea Owners
    const ideaOwners = [];
    const ideaOwnerNames = [
        'Sarah Johnson', 'Michael Chen', 'Emily Rodriguez', 'David Kim',
        'Jessica Martinez', 'Ryan Patel', 'Amanda Thompson', 'Chris Anderson',
        'Laura Wilson', 'Kevin Brown', 'Sophia Davis', 'James Miller',
        'Olivia Garcia', 'Daniel Lee', 'Emma White', 'Matthew Harris',
        'Ava Martin', 'Joshua Taylor', 'Isabella Clark', 'Andrew Lewis'
    ];

    for (let i = 0; i < 20; i++) {
        const user = await prisma.user.create({
            data: {
                email: `ideaowner${i + 1}@demo.com`,
                password: hashedPassword,
                name: ideaOwnerNames[i],
                role: 'idea_owner',
            },
        });
        ideaOwners.push(user);
    }

    console.log('✅ Created 20 idea owners');

    // Developers
    const developers = [];
    const developerNames = [
        'Alex Turner', 'Maya Patel', 'Jake Williams', 'Zoe Chen',
        'Ethan Brown', 'Luna Martinez', 'Noah Davis', 'Aria Johnson',
        'Liam Garcia', 'Mia Rodriguez', 'Oliver Smith', 'Charlotte Lee',
        'Elijah Wilson', 'Amelia Taylor', 'Lucas Anderson', 'Harper Thomas',
        'Mason Jackson', 'Evelyn White', 'Logan Harris', 'Abigail Martin'
    ];

    for (let i = 0; i < 20; i++) {
        const user = await prisma.user.create({
            data: {
                email: `developer${i + 1}@demo.com`,
                password: hashedPassword,
                name: developerNames[i],
                role: 'developer',
            },
        });
        developers.push(user);
    }

    console.log('✅ Created 20 developers');

    // Create Projects with detailed information
    const projectIdeas = [
        {
            title: 'AI-Powered Fitness Tracker',
            description: 'A mobile app that uses AI to create personalized workout plans based on user goals, fitness level, and available equipment. Includes progress tracking and nutrition recommendations.',
            skills: ['React Native', 'TensorFlow', 'Node.js', 'MongoDB'],
            scale: 'Medium',
            budget: '$15,000 - $25,000',
            timeline: '4-5 months',
            teamSize: 3,
            commitment: 'Part-time',
            location: 'Remote'
        },
        {
            title: 'Smart Home Energy Manager',
            description: 'IoT platform to monitor and optimize home energy consumption. Integrates with smart devices to reduce electricity bills and carbon footprint.',
            skills: ['IoT', 'Python', 'React', 'PostgreSQL', 'MQTT'],
            scale: 'Large',
            budget: '$30,000 - $50,000',
            timeline: '6-8 months',
            teamSize: 4,
            commitment: 'Full-time',
            location: 'Hybrid'
        },
        {
            title: 'Virtual Event Platform',
            description: 'Comprehensive platform for hosting virtual conferences, webinars, and networking events with interactive features like breakout rooms and virtual booths.',
            skills: ['WebRTC', 'Vue.js', 'Express', 'Socket.io', 'Redis'],
            scale: 'Large',
            budget: '$40,000 - $60,000',
            timeline: '7-9 months',
            teamSize: 5,
            commitment: 'Full-time',
            location: 'Remote'
        },
        {
            title: 'Language Learning Gamification App',
            description: 'Make language learning fun through gamification, daily challenges, and AI-powered conversation practice with native speakers.',
            skills: ['Flutter', 'Firebase', 'NLP', 'Python', 'Google Cloud'],
            scale: 'Medium',
            budget: '$20,000 - $35,000',
            timeline: '5-6 months',
            teamSize: 3,
            commitment: 'Flexible',
            location: 'Remote'
        },
        {
            title: 'Sustainable Fashion Marketplace',
            description: 'E-commerce platform connecting eco-conscious consumers with sustainable fashion brands. Features carbon footprint tracking and ethical sourcing verification.',
            skills: ['Next.js', 'Stripe', 'GraphQL', 'PostgreSQL', 'AWS'],
            scale: 'Large',
            budget: '$35,000 - $55,000',
            timeline: '6-8 months',
            teamSize: 4,
            commitment: 'Full-time',
            location: 'Remote'
        },
        {
            title: 'Mental Health Support Chatbot',
            description: 'AI chatbot providing 24/7 mental health support, mood tracking, and connecting users with professional therapists when needed.',
            skills: ['Python', 'NLP', 'React', 'TensorFlow', 'MongoDB'],
            scale: 'Medium',
            budget: '$18,000 - $30,000',
            timeline: '4-6 months',
            teamSize: 3,
            commitment: 'Part-time',
            location: 'Remote'
        },
        {
            title: 'Freelancer Project Management Tool',
            description: 'All-in-one platform for freelancers to manage projects, track time, send invoices, and communicate with clients.',
            skills: ['Angular', 'Node.js', 'PostgreSQL', 'Stripe', 'Docker'],
            scale: 'Medium',
            budget: '$22,000 - $38,000',
            timeline: '5-7 months',
            teamSize: 3,
            commitment: 'Flexible',
            location: 'Remote'
        },
        {
            title: 'AR Interior Design App',
            description: 'Augmented reality app allowing users to visualize furniture and decor in their space before purchasing.',
            skills: ['Unity', 'ARKit', 'ARCore', 'C#', 'Firebase'],
            scale: 'Large',
            budget: '$45,000 - $70,000',
            timeline: '8-10 months',
            teamSize: 5,
            commitment: 'Full-time',
            location: 'Hybrid'
        },
        {
            title: 'Community Recipe Sharing Platform',
            description: 'Social platform for sharing recipes, meal planning, and generating shopping lists. Includes dietary restriction filters and nutritional analysis.',
            skills: ['React', 'Express', 'MongoDB', 'AWS S3', 'Elasticsearch'],
            scale: 'Small',
            budget: '$10,000 - $18,000',
            timeline: '3-4 months',
            teamSize: 2,
            commitment: 'Part-time',
            location: 'Remote'
        },
        {
            title: 'Blockchain-Based Voting System',
            description: 'Secure, transparent voting platform using blockchain technology for elections, polls, and organizational decision-making.',
            skills: ['Solidity', 'Ethereum', 'React', 'Web3.js', 'IPFS'],
            scale: 'Large',
            budget: '$50,000 - $80,000',
            timeline: '9-12 months',
            teamSize: 6,
            commitment: 'Full-time',
            location: 'Remote'
        },
        {
            title: 'Pet Care Scheduling App',
            description: 'App for pet owners to schedule vet appointments, track vaccinations, set feeding reminders, and connect with local pet services.',
            skills: ['React Native', 'Firebase', 'Node.js', 'Google Maps API'],
            scale: 'Small',
            budget: '$12,000 - $20,000',
            timeline: '3-4 months',
            teamSize: 2,
            commitment: 'Flexible',
            location: 'Remote'
        },
        {
            title: 'Student Study Group Finder',
            description: 'Platform connecting students for collaborative learning, study groups, and peer tutoring based on courses and schedules.',
            skills: ['Vue.js', 'Django', 'PostgreSQL', 'WebSocket', 'Redis'],
            scale: 'Medium',
            budget: '$16,000 - $28,000',
            timeline: '4-5 months',
            teamSize: 3,
            commitment: 'Part-time',
            location: 'Remote'
        },
        {
            title: 'Local Business Discovery App',
            description: 'Hyperlocal app helping users discover small businesses, restaurants, and services in their neighborhood with AR navigation.',
            skills: ['Flutter', 'Google Maps', 'Firebase', 'ARCore', 'Node.js'],
            scale: 'Medium',
            budget: '$25,000 - $40,000',
            timeline: '5-6 months',
            teamSize: 4,
            commitment: 'Full-time',
            location: 'Remote'
        },
        {
            title: 'Music Collaboration Platform',
            description: 'Cloud-based DAW allowing musicians to collaborate on tracks remotely with real-time audio streaming and version control.',
            skills: ['WebAudio API', 'React', 'WebRTC', 'AWS', 'MongoDB'],
            scale: 'Large',
            budget: '$38,000 - $60,000',
            timeline: '7-9 months',
            teamSize: 5,
            commitment: 'Full-time',
            location: 'Remote'
        },
        {
            title: 'Carbon Footprint Calculator',
            description: 'App tracking personal carbon emissions from daily activities and suggesting eco-friendly alternatives with gamification.',
            skills: ['React Native', 'Node.js', 'PostgreSQL', 'Chart.js', 'APIs'],
            scale: 'Small',
            budget: '$8,000 - $15,000',
            timeline: '2-3 months',
            teamSize: 2,
            commitment: 'Part-time',
            location: 'Remote'
        },
        {
            title: 'Smart Parking Solution',
            description: 'IoT-based system for finding and reserving parking spots in real-time, reducing traffic congestion in urban areas.',
            skills: ['IoT', 'React', 'Node.js', 'MongoDB', 'Google Maps'],
            scale: 'Large',
            budget: '$42,000 - $65,000',
            timeline: '7-10 months',
            teamSize: 5,
            commitment: 'Full-time',
            location: 'Hybrid'
        },
        {
            title: 'Online Code Review Platform',
            description: 'Platform for developers to get code reviews from experienced programmers, with automated analysis and learning resources.',
            skills: ['React', 'Monaco Editor', 'Node.js', 'PostgreSQL', 'Docker'],
            scale: 'Medium',
            budget: '$20,000 - $35,000',
            timeline: '5-6 months',
            teamSize: 3,
            commitment: 'Flexible',
            location: 'Remote'
        },
        {
            title: 'Elderly Care Monitoring System',
            description: 'IoT solution for monitoring elderly family members with fall detection, medication reminders, and emergency alerts.',
            skills: ['IoT', 'React Native', 'Python', 'TensorFlow', 'AWS IoT'],
            scale: 'Large',
            budget: '$35,000 - $55,000',
            timeline: '6-8 months',
            teamSize: 4,
            commitment: 'Full-time',
            location: 'Remote'
        },
        {
            title: 'Skill Exchange Marketplace',
            description: 'Platform where people can exchange skills (e.g., guitar lessons for coding tutoring) without monetary transactions.',
            skills: ['Next.js', 'GraphQL', 'PostgreSQL', 'Stripe Connect', 'Redis'],
            scale: 'Medium',
            budget: '$18,000 - $32,000',
            timeline: '4-6 months',
            teamSize: 3,
            commitment: 'Part-time',
            location: 'Remote'
        },
        {
            title: 'Travel Itinerary Planner AI',
            description: 'AI-powered travel planner creating personalized itineraries based on preferences, budget, and travel style with real-time booking.',
            skills: ['React', 'Python', 'Machine Learning', 'APIs', 'MongoDB'],
            scale: 'Medium',
            budget: '$24,000 - $42,000',
            timeline: '5-7 months',
            teamSize: 4,
            commitment: 'Flexible',
            location: 'Remote'
        }
    ];

    // Calculate dates for each project
    const now = new Date();

    for (let i = 0; i < 20; i++) {
        // Start dates range from 2 weeks to 6 weeks from now
        const startDate = new Date(now);
        startDate.setDate(now.getDate() + 14 + (i * 2));

        // Deadlines are 1-2 weeks before start date
        const deadline = new Date(startDate);
        deadline.setDate(startDate.getDate() - (7 + (i % 7)));

        await prisma.project.create({
            data: {
                title: projectIdeas[i].title,
                description: projectIdeas[i].description,
                requiredSkills: JSON.stringify(projectIdeas[i].skills),
                status: i % 3 === 0 ? 'in_progress' : 'open',
                projectScale: projectIdeas[i].scale,
                budget: projectIdeas[i].budget,
                timeline: projectIdeas[i].timeline,
                startDate: startDate,
                deadline: deadline,
                teamSize: projectIdeas[i].teamSize,
                commitment: projectIdeas[i].commitment,
                location: projectIdeas[i].location,
                ownerId: ideaOwners[i].id,
            },
        });
    }

    console.log('✅ Created 20 projects');

    // Create Developer Profiles with detailed information
    const developerProfiles = [
        {
            bio: 'Full-stack developer with 5 years of experience in React and Node.js. Passionate about building scalable web applications.',
            skills: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker'],
            experience: 'senior',
            yearsOfExperience: 5,
            hourlyRate: '$80 - $120/hr',
            specializations: ['Full-stack Development', 'Cloud Architecture', 'API Design'],
            languages: ['JavaScript', 'TypeScript', 'Python'],
            preferredRoles: ['Full-stack Developer', 'Tech Lead', 'Solution Architect'],
            location: 'San Francisco, CA'
        },
        {
            bio: 'Mobile app developer specializing in React Native and Flutter. Love creating beautiful, performant mobile experiences.',
            skills: ['React Native', 'Flutter', 'Firebase', 'iOS', 'Android'],
            experience: 'mid',
            yearsOfExperience: 3,
            hourlyRate: '$60 - $90/hr',
            specializations: ['Mobile Development', 'Cross-platform Apps', 'UI/UX'],
            languages: ['JavaScript', 'Dart', 'Swift', 'Kotlin'],
            preferredRoles: ['Mobile Developer', 'React Native Developer', 'Flutter Developer'],
            location: 'Austin, TX'
        },
        {
            bio: 'AI/ML engineer focused on NLP and computer vision. PhD in Machine Learning from Stanford.',
            skills: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision'],
            experience: 'senior',
            yearsOfExperience: 7,
            hourlyRate: '$120 - $180/hr',
            specializations: ['Machine Learning', 'Natural Language Processing', 'Deep Learning'],
            languages: ['Python', 'R', 'C++'],
            preferredRoles: ['ML Engineer', 'AI Researcher', 'Data Scientist'],
            location: 'Boston, MA'
        },
        {
            bio: 'Frontend developer with an eye for design. Specialize in creating pixel-perfect, accessible UIs.',
            skills: ['React', 'Vue.js', 'TypeScript', 'CSS', 'Figma'],
            experience: 'mid',
            yearsOfExperience: 4,
            hourlyRate: '$65 - $95/hr',
            specializations: ['Frontend Development', 'UI/UX Design', 'Accessibility'],
            languages: ['JavaScript', 'TypeScript', 'HTML', 'CSS'],
            preferredRoles: ['Frontend Developer', 'UI Developer', 'Design Engineer'],
            location: 'Seattle, WA'
        },
        {
            bio: 'Backend engineer experienced in microservices architecture and cloud infrastructure.',
            skills: ['Node.js', 'Python', 'Kubernetes', 'AWS', 'PostgreSQL'],
            experience: 'senior',
            yearsOfExperience: 6,
            hourlyRate: '$90 - $130/hr',
            specializations: ['Backend Development', 'Microservices', 'DevOps'],
            languages: ['JavaScript', 'Python', 'Go'],
            preferredRoles: ['Backend Engineer', 'DevOps Engineer', 'Cloud Architect'],
            location: 'New York, NY'
        },
        {
            bio: 'Blockchain developer building decentralized applications on Ethereum and Solana.',
            skills: ['Solidity', 'Web3.js', 'Ethereum', 'React', 'IPFS'],
            experience: 'mid',
            yearsOfExperience: 3,
            hourlyRate: '$100 - $150/hr',
            specializations: ['Blockchain Development', 'Smart Contracts', 'DeFi'],
            languages: ['Solidity', 'JavaScript', 'Rust'],
            preferredRoles: ['Blockchain Developer', 'Smart Contract Developer', 'Web3 Engineer'],
            location: 'Remote'
        },
        {
            bio: 'Game developer with Unity and Unreal Engine experience. Created 3 published mobile games.',
            skills: ['Unity', 'C#', 'Unreal Engine', 'C++', '3D Modeling'],
            experience: 'mid',
            yearsOfExperience: 4,
            hourlyRate: '$70 - $100/hr',
            specializations: ['Game Development', '3D Graphics', 'Mobile Games'],
            languages: ['C#', 'C++', 'JavaScript'],
            preferredRoles: ['Game Developer', 'Unity Developer', '3D Artist'],
            location: 'Los Angeles, CA'
        },
        {
            bio: 'DevOps engineer passionate about CI/CD, automation, and infrastructure as code.',
            skills: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'AWS'],
            experience: 'senior',
            yearsOfExperience: 6,
            hourlyRate: '$85 - $125/hr',
            specializations: ['DevOps', 'CI/CD', 'Infrastructure as Code'],
            languages: ['Python', 'Bash', 'Go'],
            preferredRoles: ['DevOps Engineer', 'Site Reliability Engineer', 'Platform Engineer'],
            location: 'Denver, CO'
        },
        {
            bio: 'Data scientist specializing in predictive analytics and data visualization.',
            skills: ['Python', 'R', 'SQL', 'Tableau', 'Machine Learning'],
            experience: 'mid',
            yearsOfExperience: 4,
            hourlyRate: '$75 - $110/hr',
            specializations: ['Data Science', 'Analytics', 'Visualization'],
            languages: ['Python', 'R', 'SQL'],
            preferredRoles: ['Data Scientist', 'Analytics Engineer', 'ML Engineer'],
            location: 'Chicago, IL'
        },
        {
            bio: 'IoT developer building smart home and industrial IoT solutions.',
            skills: ['IoT', 'Python', 'MQTT', 'Raspberry Pi', 'Arduino'],
            experience: 'mid',
            yearsOfExperience: 3,
            hourlyRate: '$65 - $95/hr',
            specializations: ['IoT Development', 'Embedded Systems', 'Hardware Integration'],
            languages: ['Python', 'C', 'C++'],
            preferredRoles: ['IoT Developer', 'Embedded Engineer', 'Hardware Engineer'],
            location: 'Portland, OR'
        },
        {
            bio: 'Cybersecurity specialist with expertise in penetration testing and secure coding practices.',
            skills: ['Security', 'Python', 'Kali Linux', 'Network Security', 'Cryptography'],
            experience: 'senior',
            yearsOfExperience: 8,
            hourlyRate: '$110 - $160/hr',
            specializations: ['Cybersecurity', 'Penetration Testing', 'Security Auditing'],
            languages: ['Python', 'C', 'Assembly'],
            preferredRoles: ['Security Engineer', 'Penetration Tester', 'Security Consultant'],
            location: 'Washington, DC'
        },
        {
            bio: 'Junior developer eager to learn and contribute to exciting projects. Strong foundation in JavaScript.',
            skills: ['JavaScript', 'React', 'HTML', 'CSS', 'Git'],
            experience: 'junior',
            yearsOfExperience: 1,
            hourlyRate: '$30 - $50/hr',
            specializations: ['Frontend Development', 'Web Development'],
            languages: ['JavaScript', 'HTML', 'CSS'],
            preferredRoles: ['Junior Developer', 'Frontend Developer', 'Web Developer'],
            location: 'Remote'
        },
        {
            bio: 'AR/VR developer creating immersive experiences for education and entertainment.',
            skills: ['Unity', 'ARKit', 'ARCore', 'C#', 'Blender'],
            experience: 'mid',
            yearsOfExperience: 3,
            hourlyRate: '$80 - $120/hr',
            specializations: ['AR/VR Development', 'Immersive Experiences', '3D Graphics'],
            languages: ['C#', 'C++', 'JavaScript'],
            preferredRoles: ['AR/VR Developer', 'Unity Developer', 'XR Engineer'],
            location: 'San Jose, CA'
        },
        {
            bio: 'E-commerce specialist with experience in Shopify, WooCommerce, and custom solutions.',
            skills: ['Shopify', 'React', 'Node.js', 'Stripe', 'PostgreSQL'],
            experience: 'mid',
            yearsOfExperience: 4,
            hourlyRate: '$70 - $100/hr',
            specializations: ['E-commerce Development', 'Payment Integration', 'Full-stack'],
            languages: ['JavaScript', 'PHP', 'Ruby'],
            preferredRoles: ['E-commerce Developer', 'Full-stack Developer', 'Shopify Expert'],
            location: 'Miami, FL'
        },
        {
            bio: 'GraphQL expert building efficient, type-safe APIs for modern applications.',
            skills: ['GraphQL', 'Apollo', 'Node.js', 'TypeScript', 'PostgreSQL'],
            experience: 'senior',
            yearsOfExperience: 5,
            hourlyRate: '$90 - $130/hr',
            specializations: ['API Development', 'GraphQL', 'Backend Architecture'],
            languages: ['TypeScript', 'JavaScript', 'Python'],
            preferredRoles: ['Backend Developer', 'API Architect', 'GraphQL Specialist'],
            location: 'Atlanta, GA'
        },
        {
            bio: 'Mobile game developer with experience in casual and hyper-casual games.',
            skills: ['Unity', 'C#', 'Game Design', 'Monetization', 'Analytics'],
            experience: 'mid',
            yearsOfExperience: 3,
            hourlyRate: '$65 - $95/hr',
            specializations: ['Mobile Games', 'Game Design', 'Monetization'],
            languages: ['C#', 'JavaScript'],
            preferredRoles: ['Game Developer', 'Mobile Game Developer', 'Game Designer'],
            location: 'Remote'
        },
        {
            bio: 'Cloud architect designing scalable, cost-effective cloud solutions on AWS and Azure.',
            skills: ['AWS', 'Azure', 'Cloud Architecture', 'Terraform', 'Serverless'],
            experience: 'senior',
            yearsOfExperience: 7,
            hourlyRate: '$100 - $150/hr',
            specializations: ['Cloud Architecture', 'Infrastructure Design', 'Cost Optimization'],
            languages: ['Python', 'Go', 'JavaScript'],
            preferredRoles: ['Cloud Architect', 'Solutions Architect', 'Infrastructure Engineer'],
            location: 'Dallas, TX'
        },
        {
            bio: 'Recent bootcamp graduate with strong fundamentals and enthusiasm for web development.',
            skills: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'],
            experience: 'junior',
            yearsOfExperience: 1,
            hourlyRate: '$35 - $55/hr',
            specializations: ['Web Development', 'Full-stack Development'],
            languages: ['JavaScript', 'HTML', 'CSS'],
            preferredRoles: ['Junior Developer', 'Full-stack Developer', 'Web Developer'],
            location: 'Phoenix, AZ'
        },
        {
            bio: 'API developer specializing in RESTful and GraphQL APIs with comprehensive documentation.',
            skills: ['Node.js', 'Express', 'GraphQL', 'Swagger', 'PostgreSQL'],
            experience: 'mid',
            yearsOfExperience: 4,
            hourlyRate: '$70 - $105/hr',
            specializations: ['API Development', 'Backend Development', 'Documentation'],
            languages: ['JavaScript', 'TypeScript', 'Python'],
            preferredRoles: ['Backend Developer', 'API Developer', 'Integration Engineer'],
            location: 'Philadelphia, PA'
        },
        {
            bio: 'Computer vision engineer working on object detection and image recognition systems.',
            skills: ['Python', 'OpenCV', 'TensorFlow', 'PyTorch', 'Computer Vision'],
            experience: 'senior',
            yearsOfExperience: 6,
            hourlyRate: '$110 - $160/hr',
            specializations: ['Computer Vision', 'Deep Learning', 'Image Processing'],
            languages: ['Python', 'C++', 'CUDA'],
            preferredRoles: ['Computer Vision Engineer', 'ML Engineer', 'Research Scientist'],
            location: 'San Diego, CA'
        }
    ];

    for (let i = 0; i < 20; i++) {
        await prisma.developerProfile.create({
            data: {
                bio: developerProfiles[i].bio,
                skills: JSON.stringify(developerProfiles[i].skills),
                experience: developerProfiles[i].experience,
                availability: i % 4 !== 0, // 75% available
                portfolioUrl: `https://portfolio-${developers[i].name.toLowerCase().replace(' ', '-')}.com`,
                yearsOfExperience: developerProfiles[i].yearsOfExperience,
                hourlyRate: developerProfiles[i].hourlyRate,
                specializations: JSON.stringify(developerProfiles[i].specializations),
                languages: JSON.stringify(developerProfiles[i].languages),
                preferredRoles: JSON.stringify(developerProfiles[i].preferredRoles),
                githubUrl: `https://github.com/${developers[i].name.toLowerCase().replace(' ', '')}`,
                linkedinUrl: `https://linkedin.com/in/${developers[i].name.toLowerCase().replace(' ', '-')}`,
                location: developerProfiles[i].location,
                userId: developers[i].id,
            },
        });
    }

    console.log('✅ Created 20 developer profiles');

    // Create some interests (developers interested in projects)
    for (let i = 0; i < 15; i++) {
        const devIndex = Math.floor(Math.random() * 20);
        const projectIndex = Math.floor(Math.random() * 20);

        try {
            await prisma.interest.create({
                data: {
                    developerId: developers[devIndex].id,
                    projectId: ideaOwners[projectIndex].id,
                    status: i % 3 === 0 ? 'approved' : 'pending',
                    message: 'I would love to work on this project! My skills align perfectly with your requirements.',
                },
            });
        } catch (error) {
            // Skip if duplicate
        }
    }

    console.log('✅ Created sample interests');

    // Create some connections
    for (let i = 0; i < 10; i++) {
        const dev = developers[i];
        const owner = ideaOwners[i];

        try {
            await prisma.connection.create({
                data: {
                    fromUserId: dev.id,
                    toUserId: owner.id,
                    status: i % 2 === 0 ? 'approved' : 'pending',
                },
            });
        } catch (error) {
            // Skip if duplicate
        }
    }

    console.log('✅ Created sample connections');

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log('- 20 Idea Owners');
    console.log('- 20 Developers');
    console.log('- 20 Projects');
    console.log('- 20 Developer Profiles');
    console.log('- Sample interests and connections');
    console.log('\n🔐 All users have password: password123');
}

main()
    .catch((e) => {
        console.error('❌ Error seeding database:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
