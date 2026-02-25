export const initialPublicServices = [
  {
    id: 1,
    name: "City Public Library",
    category: "Education",
    description: "Main public library with extensive book collection and digital resources",
    contact: "(555) 123-4567",
    operatingHours: "Mon-Sat: 9AM-8PM, Sun: 10AM-6PM",
    status: "operational",
  },
  {
    id: 2,
    name: "Community Health Center",
    category: "Healthcare",
    description: "Primary healthcare facility for residents",
    contact: "(555) 234-5678",
    operatingHours: "24/7",
    status: "operational",
  },
  {
    id: 3,
    name: "Public Transportation Hub",
    category: "Transportation",
    description: "Central station for buses and metro services",
    contact: "(555) 345-6789",
    operatingHours: "5AM-12AM",
    status: "maintenance",
  },
];

export const initialInfrastructure = [
  {
    id: 1,
    name: "Main Street Bridge",
    type: "Bridge",
    location: "Downtown - Main Street",
    condition: "good",
    lastInspected: "2026-01-15",
    details: "Regular maintenance completed, minor repairs needed on east side",
  },
  {
    id: 2,
    name: "Central Water Treatment Plant",
    type: "Water Facility",
    location: "Industrial District",
    condition: "excellent",
    lastInspected: "2026-02-10",
    details: "All systems operational, upgraded filtration system installed",
  },
  {
    id: 3,
    name: "Fifth Avenue Power Grid",
    type: "Electrical",
    location: "Fifth Avenue",
    condition: "fair",
    lastInspected: "2025-12-20",
    details: "Scheduled upgrade required, temporary issues during peak hours",
  },
];

export const initialAmenities = [
  {
    id: 1,
    name: "Riverside Park",
    category: "Recreation",
    description: "Beautiful park with walking trails, playground, and picnic areas",
    address: "123 River Road",
    rating: 4.5,
    accessible: true,
  },
  {
    id: 2,
    name: "City Sports Complex",
    category: "Sports",
    description: "Multi-sport facility with swimming pool, tennis courts, and gym",
    address: "456 Athletic Drive",
    rating: 4.2,
    accessible: true,
  },
  {
    id: 3,
    name: "Downtown Shopping District",
    category: "Shopping",
    description: "Popular shopping area with retail stores and dining options",
    address: "Market Street",
    rating: 4.0,
    accessible: true,
  },
];

export const initialIssues = [
  {
    id: 1,
    type: "Road",
    title: "Pothole on Oak Street",
    location: "Oak Street & 3rd Avenue",
    description: "Large pothole causing damage to vehicles",
    reportedBy: "John Smith",
    status: "in-progress",
    date: "2026-02-20",
  },
  {
    id: 2,
    type: "Utilities",
    title: "Street Light Outage",
    location: "Maple Lane",
    description: "Several street lights not working",
    reportedBy: "Jane Doe",
    status: "pending",
    date: "2026-02-22",
  },
];

export const initialFeedback = [
  {
    id: 1,
    amenityId: 1,
    amenityName: "Riverside Park",
    rating: 5,
    comment: "Great place for family outings, well-maintained facilities",
    name: "Sarah Johnson",
    date: "2026-02-18",
  },
  {
    id: 2,
    amenityId: 2,
    amenityName: "City Sports Complex",
    rating: 4,
    comment: "Good facilities, but could use more parking space",
    name: "Mike Wilson",
    date: "2026-02-19",
  },
];

export const initialUsers = [
  { id: 1, email: "admin@city.com", password: "admin123", name: "surya123", role: "admin" },
  { id: 2, email: "user@city.com", password: "user123", name: "surya", role: "user" },
];
