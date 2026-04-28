BEGIN;

TRUNCATE TABLE media, contact_messages, testimonials, experience, skills, projects, profile, admins, settings RESTART IDENTITY CASCADE;

INSERT INTO admins (email, password_hash) VALUES
('admin@portfolio.dev', '$2b$12$Od719iAhoLCJLb0WlE18VuBbu5l5E3L7iShBjqCbQbPJXgfpeLuMq');

INSERT INTO profile (full_name, title, bio, photo_url, location, email, phone, resume_url) VALUES
('Ashan Karunaratne', 'Senior Full-Stack Engineer', 'I design and ship fast, accessible, and maintainable web products with a strong bias for simplicity, performance, and clean architecture.', '/uploads/profile/ashan-profile.jpg', 'Colombo, Sri Lanka', 'ashan@portfolio.dev', '+94 77 123 4567', '/uploads/resume/ashan-karunaratne-resume.pdf');

INSERT INTO projects (title, description, long_description, image_url, tech_stack, github_url, live_url, featured, view_count, order_index) VALUES
('E-commerce platform', 'A conversion-focused marketplace with payments, analytics, and inventory workflows.', 'A production e-commerce platform with secure checkout, order tracking, admin inventory management, and analytics dashboards. Built to handle promotional campaigns, product variants, and multi-step purchase flows.', '/uploads/projects/ecommerce.jpg', ARRAY['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'], 'https://github.com/ashan/ecommerce', 'https://shop.ashan.dev', TRUE, 1842, 1),
('Task manager SaaS', 'A collaborative work management tool with real-time updates and team spaces.', 'A team productivity platform with live board updates, role-based access, notifications, and integrations that keep remote teams aligned.', '/uploads/projects/task-manager.jpg', ARRAY['Vue', 'Express', 'MySQL', 'WebSocket'], 'https://github.com/ashan/task-manager', 'https://tasks.ashan.dev', TRUE, 1276, 2),
('AI writing assistant', 'An editor that improves tone, grammar, and clarity with AI suggestions.', 'An AI-assisted writing workspace with reusable prompts, content scoring, and structured editing flows for founders and marketing teams.', '/uploads/projects/ai-writer.jpg', ARRAY['Next.js', 'FastAPI', 'OpenAI', 'TailwindCSS'], 'https://github.com/ashan/ai-writer', 'https://write.ashan.dev', FALSE, 902, 3);

INSERT INTO skills (name, category, icon, proficiency, order_index) VALUES
('React', 'Frontend', 'react', 96, 1),
('Next.js', 'Frontend', 'nextjs', 92, 2),
('TypeScript', 'Frontend', 'typescript', 90, 3),
('Node.js', 'Backend', 'nodejs', 92, 4),
('Express', 'Backend', 'express', 90, 5),
('PostgreSQL', 'Database', 'postgres', 88, 6),
('Docker', 'DevOps', 'docker', 84, 7),
('AWS', 'DevOps', 'aws', 78, 8);

INSERT INTO experience (role, company, company_url, start_date, end_date, current, description, type, order_index) VALUES
('Senior Full-Stack Developer', 'TechNova', 'https://technova.example', '2024-01-01', NULL, TRUE, 'Leading architecture and delivery for customer-facing SaaS applications, improving release velocity and front-end performance.', 'work', 1),
('Frontend Engineer', 'Pixel Studio', 'https://pixelstudio.example', '2023-01-01', '2023-12-31', FALSE, 'Built design system components, improved accessibility coverage, and collaborated with product and design to ship polished interfaces.', 'work', 2),
('Junior Developer', 'Webcraft Agency', 'https://webcraft.example', '2022-01-01', '2022-12-31', FALSE, 'Developed client websites, supported backend integrations, and learned production deployment workflows.', 'work', 3),
('B.Sc. Computer Science', 'University of Colombo', 'https://cmb.ac.lk', '2018-01-01', '2022-12-31', FALSE, 'Studied software engineering, data structures, databases, and distributed systems.', 'education', 4);

INSERT INTO testimonials (name, role, company, avatar_url, quote, visible, order_index) VALUES
('Sarah R.', 'CEO', 'RetailFlow', '/uploads/avatars/sarah.jpg', 'Ashan delivered the entire e-commerce platform ahead of schedule. The code quality was exceptional and easy to maintain.', TRUE, 1),
('Marcus K.', 'CTO', 'TaskStack', '/uploads/avatars/marcus.jpg', 'He thinks beyond the code and always considers UX, performance, and long-term scalability.', TRUE, 2),
('Lena P.', 'Founder', 'Writely', '/uploads/avatars/lena.jpg', 'He turned our messy requirements into a polished SaaS product in just six weeks.', TRUE, 3);

INSERT INTO settings (key, value) VALUES
('site_title', 'Ashan Karunaratne | Portfolio'),
('site_tagline', 'Senior Full-Stack Engineer building polished, high-performance web products.'),
('site_description', 'A modern personal portfolio with a dynamic content-driven frontend and an admin dashboard.'),
('theme_color', '#7c3aed'),
('client_url', 'http://localhost:3000'),
('social_github', 'https://github.com/ashan'),
('social_linkedin', 'https://linkedin.com/in/ashan'),
('social_twitter', 'https://x.com/ashan');

INSERT INTO media (filename, original_name, url, size, mime_type) VALUES
('profile-ashan-profile.jpg', 'ashan-profile.jpg', '/uploads/profile/profile-ashan-profile.jpg', 154321, 'image/jpeg'),
('project-ecommerce.jpg', 'ecommerce.jpg', '/uploads/projects/project-ecommerce.jpg', 243211, 'image/jpeg'),
('project-task-manager.jpg', 'task-manager.jpg', '/uploads/projects/project-task-manager.jpg', 221422, 'image/jpeg');

INSERT INTO contact_messages (name, email, subject, message, read) VALUES
('Priya S.', 'priya@example.com', 'Freelance project', 'We would like to discuss a SaaS landing page and admin portal.', FALSE),
('Daniel T.', 'daniel@example.com', 'Full-time opportunity', 'Our team would love to speak about a senior frontend role.', TRUE),
('Anika M.', 'anika@example.com', 'Website refresh', 'Looking for a design-led portfolio refresh for a consultancy site.', FALSE);

COMMIT;