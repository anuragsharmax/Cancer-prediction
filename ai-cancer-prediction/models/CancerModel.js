const oncologyDatabase = {
    lung: [
        { diagnosis: 'Benign / Normal', stage: 'N/A', info: 'The X-ray reveals clear lung fields without any suspicious nodules or masses. No signs of malignant pulmonary lesions.', action: 'Routine annual check-up recommended. No immediate oncological intervention required.' },
        { diagnosis: 'Non-Small Cell Lung Cancer (NSCLC)', stage: 'Stage IIA', info: 'A distinct peripheral nodule is observed in the right upper lobe, exhibiting irregular margins typical of adenocarcinoma.', action: 'Immediate referral for a PET-CT scan and biopsy to confirm pathology.' },
        { diagnosis: 'Small Cell Lung Cancer (SCLC)', stage: 'Stage III (Extensive)', info: 'Large central mass with mediastinal lymph node involvement noted. Highly aggressive appearance consistent with SCLC.', action: 'Urgent oncology consultation for chemotherapy and radiotherapy planning.' }
    ],
    brain: [
        { diagnosis: 'No Malignancy Detected', stage: 'N/A', info: 'Brain MRI shows normal gray and white matter differentiation. Ventricles and sulci are within normal limits. No space-occupying lesions.', action: 'Maintain healthy lifestyle. Re-evaluate if neurological symptoms appear.' },
        { diagnosis: 'Glioblastoma Multiforme (GBM)', stage: 'Grade IV', info: 'Large, irregularly shaped mass in the temporal lobe with a necrotic center and surrounding edema. High contrast enhancement observed.', action: 'Urgent neurosurgical consultation for maximal safe resection followed by chemoradiation.' },
        { diagnosis: 'Low-Grade Glioma', stage: 'Grade II', info: 'Well-defined, non-enhancing lesion observed in the frontal lobe. Minimal mass effect and no surrounding edema.', action: 'Schedule a functional MRI and neurosurgical evaluation for potential biopsy or resection.' }
    ],
    breast: [
        { diagnosis: 'BI-RADS 1 - Negative', stage: 'N/A', info: 'Mammogram shows symmetrical breasts with no masses, architectural distortion, or suspicious calcifications.', action: 'Continue routine annual mammogram screening.' },
        { diagnosis: 'Invasive Ductal Carcinoma', stage: 'Stage IIB', info: 'Spiculated high-density mass observed in the upper outer quadrant with associated pleomorphic microcalcifications.', action: 'Ultrasound-guided core needle biopsy required immediately.' }
    ],
    skin: [
        { diagnosis: 'Benign Nevus', stage: 'N/A', info: 'Dermoscopic image shows a symmetric, well-demarcated pigmented lesion with a regular pigment network.', action: 'Monitor clinically using the ABCDE rule.' },
        { diagnosis: 'Malignant Melanoma', stage: 'Stage IB', info: 'Asymmetric lesion with irregular borders, color variegation (blue-white veil), and atypical pigment network.', action: 'Urgent excisional biopsy with 2mm margins for histopathological staging.' }
    ]
};

exports.getPrediction = (scanType) => {
    const options = oncologyDatabase[scanType] || oncologyDatabase['lung'];
    const randomIndex = Math.floor(Math.random() * options.length);
    const result = options[randomIndex];
    
    // Generate a random confidence score between 87.0% and 99.9%
    const confidence = (Math.random() * (99.9 - 87.0) + 87.0).toFixed(1);
    
    return {
        ...result,
        confidence: confidence
    };
};