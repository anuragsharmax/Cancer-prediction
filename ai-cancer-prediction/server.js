const express = require('express');
const path = require('path');
const fs = require('fs');
const indexRoutes = require('./routes/indexRoutes');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRoutes);

app.use((req, res) => {
    res.status(404).render('404', { title: '404 - Page Not Found' });
});

app.use((err, req, res, next) => {
    if (err.message && err.message.includes('Only images')) {
        return res.redirect('/?error=invalid');
    }
    console.error('Server Error:', err);
    res.status(500).send('Internal Server Error! Please check the console logs.');
});

// Cleanup old uploads (files older than 1 hour) every hour
const uploadsDir = path.join(__dirname, 'public/uploads');
setInterval(() => {
    if (fs.existsSync(uploadsDir)) {
        fs.readdir(uploadsDir, (err, files) => {
            if (err) return console.error('Cleanup read error:', err);
            const now = Date.now();
            files.forEach(file => {
                if (file === '.gitkeep') return;
                const filePath = path.join(uploadsDir, file);
                fs.stat(filePath, (err, stats) => {
                    if (err) return;
                    if (now - stats.mtimeMs > 3600000) { // 1 hour
                        fs.unlink(filePath, err => {
                            if (err) console.error('Failed to delete old file:', err);
                        });
                    }
                });
            });
        });
    }
}, 3600000);

app.listen(PORT, () => {
    console.log('=================================');
    console.log('🩺 MedOnc AI Server is Live!');
    console.log('🚀 Port: ' + PORT);
    console.log('👉 Visit: http://localhost:' + PORT);
    console.log('=================================');
});