const express = require("express");
const app = express();
const path = require("path");

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Dummy hospital data (temporary – will connect DB later)
const hospitals = [
  {
    id: 1,
    name: "Aditya Birla Memorial Hospital",
    specialization: "Multi-Specialty",
    distance: "2.5 km",
    beds: 35,
    ambulance: "+91 80070 10000",
    rating: 4.9,
  },
  {
    id: 2,
    name: "Sahyadri Hospital",
    specialization: "Cardiology",
    distance: "3.2 km",
    beds: 20,
    ambulance: "+91 88888 77777",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Ruby Hall Clinic",
    specialization: "Oncology",
    distance: "5.1 km",
    beds: 25,
    ambulance: "+91 99999 66666",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Jehangir Hospital",
    specialization: "Neurology",
    distance: "4.2 km",
    beds: 18,
    ambulance: "+91 77777 88888",
    rating: 4.6,
  }
];

// API route for frontend
app.get("/api/hospitals", (req, res) => {
  res.json(hospitals);
});
const express = require("express");
const app = express();
const path = require("path");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let hospitals = [
  {
    id: 1,
    name: "Ruby Hall Clinic",
    specialization: "Cardiology",
    distance: 2.1,
    affordability: "₹₹₹",
    beds: 20,
    rating: 4.9,
    ambulance: "020-26163391",
    insurance: ["ICICI Lombard", "Star Health"],
    tests: ["ECG", "Angiogram", "Stress Test"]
  },
  {
    id: 2,
    name: "Sahyadri Hospital",
    specialization: "Neurology",
    distance: 3.5,
    affordability: "₹₹",
    beds: 18,
    rating: 4.7,
    ambulance: "020-67213200",
    insurance: ["LIC Health", "HDFC Ergo"],
    tests: ["MRI", "CT Scan", "EEG"]
  }
  // ADD ALL 10 HOSPITALS HERE LIKE BEFORE
];

// GET all hospitals
app.get("/api/hospitals", (req, res) => {
  res.json(hospitals);
});

// UPDATE hospital by ID
app.put("/api/hospitals/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = hospitals.findIndex(h => h.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Hospital not found" });
  }

  hospitals[index] = { ...hospitals[index], ...req.body };
  res.json({ message: "Hospital updated", hospital: hospitals[index] });
});

// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
