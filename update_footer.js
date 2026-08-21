const fs = require('fs');
const path = require('path');

const footerGridReplacement = `            <div class="footer-grid">
                <div class="footer-col">
                    <h4 class="footer-title">Office Address</h4>
                    <p class="footer-desc">2nd Floor, Maruti Complex,<br>Abu Road, Rajasthan 307026, India</p>
                    <a href="tel:+919676659153" class="footer-contact" style="display:block; margin-top:10px;">&#128222; +91 96766-59153</a>
                    <a href="tel:+919057071463" class="footer-contact" style="display:block;">&#128222; +91 90570-71463</a>
                </div>
                <div class="footer-col">
                    <h4 class="footer-title">Quick Links</h4>
                    <ul class="footer-links">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="collections.html">Collections</a></li>
                        <li><a href="marble.html">Marble</a></li>
                        <li><a href="services.html">Services</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4 class="footer-title">More Links</h4>
                    <ul class="footer-links">
                        <li><a href="projects.html">Projects</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4 class="footer-title">Contact Us</h4>
                    <p class="footer-desc"><a href="mailto:info@redescreation.in" style="color:inherit;">info@redescreation.in</a></p>
                    <p class="footer-desc"><a href="mailto:redescreation@gmail.com" style="color:inherit;">redescreation@gmail.com</a></p>
                    <p class="footer-desc mt-2"><b>Mon - Fri:</b> 9:00 AM - 6:00 PM</p>
                    <p class="footer-desc"><b>Sat:</b> 10:00 AM - 2:00 PM</p>
                    <p class="footer-desc"><b>Sun:</b> Closed</p>
                </div>
            </div>`;

const files = fs.readdirSync(__dirname).filter(file => file.endsWith('.html'));
for (const file of files) {
    const filePath = path.join(__dirname, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    content = content.replace(/<div class="footer-grid">[\s\S]*?<\/div>\s*<\/div>\s*<div class="footer-bottom/g, footerGridReplacement + '\n        </div>\n        <div class="footer-bottom');
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
}
