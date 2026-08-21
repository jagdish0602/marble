const fs = require('fs');
const path = require('path');

const originalText = '<p>Copyright 2026 Marblegra Night All Rights Reserved.</p>';
const newText = '<p>&copy; 2025 Redes Creation. All rights reserved by <a href="https://redescreation.in/" style="color:inherit; text-decoration:underline;">Redes Creation</a></p>';

const files = fs.readdirSync(__dirname).filter(file => file.endsWith('.html'));
for (const file of files) {
    const filePath = path.join(__dirname, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (content.includes(originalText)) {
        content = content.replace(originalText, newText);
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${file}`);
    }
}
