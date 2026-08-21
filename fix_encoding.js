const fs = require('fs');
const path = require('path');

const replacements = {
    'âž¤': '<i class="fa-solid fa-arrow-right"></i>',
    'â€¢': '&bull;',
    'â—€': '&#9664;',
    'â–¶': '&#9654;',
    'â€™': "'",
    'â€”': '&mdash;',
    'â€“': '&ndash;',
    'â ž': '<i class="fa-solid fa-quote-right"></i>'
};

const files = fs.readdirSync(__dirname).filter(file => file.endsWith('.html'));

for (const file of files) {
    const filePath = path.join(__dirname, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let updated = false;

    for (const [badChar, goodChar] of Object.entries(replacements)) {
        if (content.includes(badChar)) {
            // Use global replace
            content = content.split(badChar).join(goodChar);
            updated = true;
        }
    }

    if (updated) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${file}`);
    }
}
