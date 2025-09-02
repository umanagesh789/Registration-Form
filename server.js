const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();
const PORT = 3000;

// Set up multer for file uploads
const upload = multer({ dest: 'uploads/' });

app.use(express.static(path.join(__dirname)));
app.use(express.urlencoded({ extended: true }));

app.post('/register', upload.single('profilePic'), (req, res) => {
    const data = req.body;
    const file = req.file;
    console.log('--- Registration Data ---');
    console.log('Full Name:', data.fullname);
    console.log('Email:', data.email);
    console.log('Password:', data.password);
    console.log('Date of Birth:', data.dob);
    console.log('Gender:', data.gender);
    console.log('Phone:', data.phone);
    console.log('Address:', data.address);
    console.log('Course:', data.course);
    console.log('Hobbies:', data.hobbies);
    console.log('Website:', data.website);
    console.log('Favorite Color:', data.color);
    console.log('Agreed to Terms:', data.agree ? 'Yes' : 'No');
    if (file) {
        console.log('Profile Picture:', file.originalname, '->', file.path);
    } else {
        console.log('Profile Picture: None');
    }
    res.send('<h2>Registration Successful!</h2><p>Thank you for registering.</p>');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
