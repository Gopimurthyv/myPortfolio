import {
    Html,Css,Js,Java, 
    Php, Laravel,Jquery, Bootstrap, Tailwindcss, Ajax,
    Jira, Seo, Smm, Git, Github, RestApi , PostmanAPI,
    React, Nextjs, Mysql, Docker, Hive, Vite
} from "../public/skill/index";

export const profile = {
    name: 'Gopi Murthy. V',
    title: 'Full Stack Developer',
    summary: 'I build performant, accessible web apps with delightful 3D interfaces and clear UX.',
    contact: {
        email: 'gopimurthy3002@gmail.com',
        phone: '+91-7825083516',
        location: 'Bengaluru, India',
        linkedin: 'https://linkedin.com/in/gopimurthyv',
        github: 'https://github.com/gopimurthyv'
    },
    education: [
        {
            school: 'GTN Arts College',
            degree: 'B.sc Computer Science',
            from: '2019',
            to: '2022',
            details: 'Percentage : 85'
        },
        {
            school: 'Holy Cross Convent Matric Higher Secondary School',
            degree: 'Higher Secondary',
            from: '2018',
            to: '2019',
            details: 'Percentage: 73.3'
        },
        {
            school: 'Holy Cross Convent Matric Higher Secondary School',
            degree: 'SSLC',
            from: '2016',
            to: '2017',
            details: 'Percentage: 94'
        }
    ],
    experience: [
        {
            company: 'Elroi Software',
            role: 'Web Devloper Intern',
            from: '2025-04',
            to: '2025-08',
            location: 'Madurai',
            bullets: [
            'Built interactive 3D product viewers using React Three Fiber',
            'Optimized bundle size and improved lighthouse performance by 25%'
            ]
        },
        {
            company: 'Labmentix',
            role: 'Web Developer Intern',
            from: '2025-02',
            to: '2025-03',
            location: 'Bengaluru',
            bullets: [
            'Built interactive 3D product viewers using React Three Fiber',
            'Optimized bundle size and improved lighthouse performance by 25%'
            ]
        },
        {
            company: 'Elceilo Avenue',
            role: 'Digital Marketing',
            from: '2024-04',
            to: '2024-06',
            location: 'Bengaluru',
            bullets: [
            'Built interactive 3D product viewers using React Three Fiber',
            'Optimized bundle size and improved lighthouse performance by 25%'
            ]
        }
    ],
    skills: [
        {
            programming : [
                { name: 'Javascript', level: 90, icon: Js },
                { name: 'Java', level: 75, icon: Java },
                { name: 'PHP', level: 88, icon: Php },
                { name: 'Laravel', level: 70, icon: Laravel },
            ],
            frontend : [
                { name: 'HTML5', level: 95, icon: Html },
                { name: 'CSS3', level: 81, icon: Css },
                { name: 'React', level: 80, icon: React },
                { name: 'Next.js', level: 80, icon: Nextjs },
                { name: 'jQuery', level: 75, icon: Jquery },
                { name: 'Ajax', level: 69, icon: Ajax },
                { name: 'TailwindCSS', level: 86, icon: Tailwindcss },
                { name: 'Bootstrap', level: 72, icon: Bootstrap },
            ],
            database : [
                { name: 'MySql', level: 82, icon: Mysql }
            ],
            tools:[
                {name: 'GitHub', level: 90, icon: Github },
                {name: 'Postman API', level: 80, icon: PostmanAPI },
                {name: 'Hive', level: 65, icon: Hive},
                {name: 'Jira', level: 55, icon: Jira},
                {name: 'vite', level: 65, icon: Vite},
                {name: 'Docker', level: 50, icon: Docker},
            ],
            others:[
                { name: 'Git', level: 80, icon: Git },
                { name: 'Rest API', level: 65, icon: RestApi },
                { name: 'SEO', level: 65, icon: Seo },
                { name: 'SMM', level: 65, icon: Smm },
            ],
        }
    ],
    projects: [
        {
            slug: 'Speech-To-Text',
            title: 'Speech To Text',
            summary: 'Interactive 3D UI portfolio built with React Three Fiber',
            cover: '/assets/sample-cover.png',
            tech: [
                { name: 'Next.js' },
                { name: 'Tailwind Cssr' },
                { name: 'Supabase Database' }
            ],
            github: 'https://github.com/gopimurthyv/portfolio',
            demo: 'https://3d-portfolio-gopimurthyv.vercel.app'
        }
    ]
};