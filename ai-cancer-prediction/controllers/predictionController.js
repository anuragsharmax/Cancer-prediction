const CancerModel = require('../models/CancerModel');

exports.renderHome = (req, res) => { 
    const error = req.query.error;
    let errorMessage = null;
    if (error === 'nofile') errorMessage = 'Please select a valid image file to upload.';
    else if (error === 'invalid') errorMessage = 'Only image files (JPEG, PNG) are allowed.';
    
    res.render('index', { title: 'Home - AI Oncology Predictor', errorMessage: errorMessage }); 
};
exports.renderAbout = (req, res) => { res.render('about', { title: 'About the Project' }); };

exports.processPrediction = (req, res) => {
    if (!req.file) return res.redirect('/?error=nofile');
    
    const scanType = req.body.scanType;
    const patientID = 'PT-' + Math.floor(Math.random() * 90000 + 10000); // Generate mock patient ID
    const imagePath = '/uploads/' + req.file.filename;
    
    const predictionData = CancerModel.getPrediction(scanType);

    // Render result page with simulated delay data
    res.render('result', {
        title: 'Oncology Report',
        imagePath: imagePath,
        scanType: scanType.toUpperCase(),
        patientID: patientID,
        date: new Date().toLocaleDateString(),
        result: predictionData
    });
};