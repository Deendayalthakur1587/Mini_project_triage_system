# Flask Backend Integration Guide

## 🎯 Overview

This is an advanced AI-powered Triage and Emergency Prioritization System built with React, TypeScript, and Tailwind CSS. The application is designed to work seamlessly with a Flask backend and currently uses mock data for demonstration purposes.

## ✨ Key Features

- **Real-time Dashboard**: Live statistics and priority queue visualization
- **AI Severity Assessment**: Intelligent patient prioritization based on symptoms and condition
- **Patient Management**: Complete workflow from admission to treatment monitoring
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Auto-refresh**: Real-time updates every 5 seconds
- **Advanced Animations**: Smooth transitions and professional UI interactions
- **Detailed Patient Views**: Comprehensive assessment with AI recommendations

## 🚀 Getting Started

The application is fully functional with mock data. Currently includes:
- 8 active patients across different severity levels
- 4 patients under treatment monitoring
- Real-time priority queue sorting
- Treatment duration tracking

## API Configuration

1. **Update the API Base URL**
   
   Open `/services/api.ts` and update the `API_BASE_URL` constant:
   ```typescript
   const API_BASE_URL = 'http://your-flask-server:5000';
   ```

## Required Flask Endpoints

Your Flask backend should implement the following endpoints:

### 1. Add Patient (POST /patients)

**Request Body:**
```json
{
  "name": "John Doe",
  "age": 45,
  "gender": "male",
  "symptoms": ["Chest Pain", "Difficulty Breathing"],
  "severity": "High"
}
```

**Response:**
```json
{
  "id": "1001",
  "name": "John Doe",
  "age": 45,
  "gender": "male",
  "symptoms": ["Chest Pain", "Difficulty Breathing"],
  "severity": "High",
  "date": "2025-11-06T08:30:00Z",
  "status": "active"
}
```

### 2. Get Patients List (GET /patients_list)

**Query Parameters:**
- `status` (optional): "active" or "monitoring"

**Response:**
```json
[
  {
    "id": "1001",
    "name": "John Doe",
    "age": 45,
    "gender": "male",
    "symptoms": ["Chest Pain", "Difficulty Breathing"],
    "severity": "High",
    "date": "2025-11-06T08:30:00Z",
    "status": "active"
  }
]
```

### 3. Move Patient to Monitoring (PUT /patients/{id}/move-to-monitoring)

**Response:**
```json
{
  "id": "1001",
  "status": "monitoring",
  "message": "Patient moved to monitoring successfully"
}
```

## Enabling API Integration

Once your Flask backend is ready, uncomment the actual API calls in `/services/api.ts` and remove the mock implementations.

### Example: Updating addPatient function

**Current (Mock):**
```typescript
export const addPatient = async (patientData) => {
  // Mock implementation
  const newPatient = { id: String(nextId++), ...patientData };
  mockPatients.push(newPatient);
  return newPatient;
};
```

**Updated (Real API):**
```typescript
export const addPatient = async (patientData) => {
  const response = await fetch(`${API_BASE_URL}/patients`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patientData),
  });
  
  if (!response.ok) throw new Error('Failed to add patient');
  return await response.json();
};
```

## CORS Configuration

Make sure your Flask backend allows CORS for the React app:

```python
from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes
```

## Testing

1. Start your Flask backend server
2. Update the `API_BASE_URL` in `/services/api.ts`
3. Uncomment the real API implementations
4. Test each feature:
   - Add a new patient
   - View active patients
   - Move patient to monitoring
   - View monitoring patients

## Current Mock Data

The application includes sample patients for demonstration:
- John Doe (High severity - Chest Pain, Difficulty Breathing)
- Sarah Johnson (Medium severity - Abdominal Pain, Nausea)
- Michael Chen (Low severity - Fever, Dizziness)
- Emily Williams (High severity - Monitoring)

## Environment Variables (Optional)

For better configuration management, you can use environment variables:

1. Create a `.env` file:
   ```
   VITE_API_BASE_URL=http://localhost:5000
   ```

2. Update `/services/api.ts`:
   ```typescript
   const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
   ```

## Troubleshooting

**Issue:** CORS errors
- **Solution:** Ensure CORS is properly configured in Flask backend

**Issue:** Network request failed
- **Solution:** Verify Flask server is running and accessible at the configured URL

**Issue:** 404 errors
- **Solution:** Confirm all Flask endpoints match the URLs in api.ts

## Team Information

- **Leader:** Deendayal (2315510059)
- **Members:** Harish Kumar Gautam (2315510081), Krishnaveer (2315510105)
- **Mentor:** Dr. Rohini Raina
- **Institution:** GLA University, Mathura
