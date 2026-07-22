# RespiraScan

RespiraScan is an AI-powered web application that assists in the early detection of respiratory diseases from chest X-ray images. The application allows healthcare professionals to upload X-rays, performs automated image analysis using deep learning models, and generates prediction reports through an intuitive web interface.

---

## Features

- Upload chest X-ray images
- Detect Pneumonia
- Detect Tuberculosis
- Deep learning-based image classification
- AI prediction with confidence score
- PDF report generation
- Doctor-friendly dashboard
- Patient management system

---

## Tech Stack

### Frontend

- React
- Vite
- JavaScript
- CSS

### Backend

- Node.js
- Express.js

### AI / Machine Learning

- Python
- TensorFlow / Keras
- OpenCV
- NumPy

---

## Folder Structure

```
backend/
frontend/
README.md
```

---

## Installation

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### AI Model

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Run the prediction service according to your backend integration.

---

## Workflow

1. Upload a chest X-ray image.
2. The backend forwards the image to the AI model.
3. The model predicts the disease class.
4. The prediction is displayed on the dashboard.
5. A PDF report is generated for the doctor.

---

## Future Improvements

- Multi-class disease detection
- Grad-CAM heatmap visualization
- Medical history tracking
- Cloud deployment
- Authentication and role-based access
- Explainable AI visualizations

---

## Author

Mrinmayi Barve