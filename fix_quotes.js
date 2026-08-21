const fs = require('fs');
const path = require('path');

const files = fs.readdirSync(__dirname).filter(file => file.endsWith('.html'));

for (const file of files) {
    const filePath = path.join(__dirname, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace quote-icon contents using regex
    const newContent = content.replace(/<div class="quote-icon">.*?<\/div>/g, '<div class="quote-icon"><i class="fa-solid fa-quote-right"></i></div>');
    
    if (content !== newContent) {
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log(`Updated ${file}`);
    }
}
