const express = require('express');
const app = express();
const path = require('path');

// Set EJS as the template engine
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

// CUSTOM MIDDLEWARE: Verify Request Time
const workingHoursMiddleware = (req, res, next) => {
    const date = new Date();
    const day = date.getDay(); // 0 is Sunday, 1 is Monday... 6 is Saturday
    const hour = date.getHours();

    // Monday (1) to Friday (5) and 9 to 17 (5 PM)
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next();
    } else {
        res.send('<h1>Closed!</h1><p>Our website is only available Mon-Fri, 9:00 to 17:00.</p>');
    }
};

// Apply middleware to all routes
app.use(workingHoursMiddleware);

// ROUTES
app.get('/', (req, res) => res.render('index', { title: 'Home' }));
app.get('/services', (req, res) => res.render('services', { title: 'Our Services' }));
app.get('/contact', (req, res) => res.render('contact', { title: 'Contact Us' }));

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));