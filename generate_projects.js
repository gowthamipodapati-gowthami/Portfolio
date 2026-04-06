import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectsListPath = path.join(__dirname, 'projects.json');
const blogDir = path.join(__dirname, 'src', 'content', 'blog');

// Clear existing blog files
const existingFiles = fs.readdirSync(blogDir);
for (const file of existingFiles) {
    if (file.endsWith('.md') || file.endsWith('.mdx')) {
        fs.unlinkSync(path.join(blogDir, file));
    }
}

// Read projects
const projects = JSON.parse(fs.readFileSync(projectsListPath, 'utf8'));

// Create a markdown file for each project
projects.forEach((proj, index) => {
    const safeName = proj.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const desc = proj.desc ? proj.desc.replace(/"/g, '\\"') : `Repository for ${proj.name}.`;
    
    // Create a sequential pubDate (to keep them in order)
    const date = new Date(Date.now() - index * 86400000).toISOString().split('T')[0];

    const content = `---
title: "${proj.name}"
description: "${desc}"
pubDate: "${date}"
---

### ${proj.name}

${proj.desc || 'No description provided on GitHub.'}

[View Repository on GitHub](${proj.url})
`;

    fs.writeFileSync(path.join(blogDir, `${safeName}.md`), content);
});

console.log('Projects generated successfully.');
