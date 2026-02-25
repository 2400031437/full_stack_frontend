import React, { createContext, useContext, useState } from "react";
import {
  initialPublicServices,
  initialInfrastructure,
  initialAmenities,
  initialIssues,
  initialFeedback,
  initialUsers,
} from "../data/initialData";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(initialUsers);
  const [publicServices, setPublicServices] = useState(initialPublicServices);
  const [infrastructure, setInfrastructure] = useState(initialInfrastructure);
  const [amenities] = useState(initialAmenities);
  const [issues, setIssues] = useState(initialIssues);
  const [feedback, setFeedback] = useState(initialFeedback);

  const login = (email, password, role) => {
    // Demo: accept any email/password
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      setCurrentUser({ ...existingUser, role: role || existingUser.role });
      return true;
    }
    // Create demo user
    const newUser = {
      id: Date.now(),
      email,
      password,
      name: email.split("@")[0],
      role: role || "user",
    };
    setCurrentUser(newUser);
    return true;
  };

  const register = (name, email, password) => {
    const newUser = { id: Date.now(), email, password, name, role: "user" };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => setCurrentUser(null);

  // Public Services CRUD
  const addService = (service) => {
    setPublicServices((prev) => [...prev, { ...service, id: Date.now() }]);
  };
  const updateService = (id, data) => {
    setPublicServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
  };
  const deleteService = (id) => {
    setPublicServices((prev) => prev.filter((s) => s.id !== id));
  };

  // Infrastructure CRUD
  const addInfrastructure = (item) => {
    setInfrastructure((prev) => [...prev, { ...item, id: Date.now() }]);
  };
  const updateInfrastructure = (id, data) => {
    setInfrastructure((prev) => prev.map((i) => (i.id === id ? { ...i, ...data } : i)));
  };
  const deleteInfrastructure = (id) => {
    setInfrastructure((prev) => prev.filter((i) => i.id !== id));
  };

  // Issues
  const addIssue = (issue) => {
    setIssues((prev) => [...prev, { ...issue, id: Date.now(), date: new Date().toISOString().split("T")[0], status: "pending" }]);
  };
  const updateIssueStatus = (id, status) => {
    setIssues((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
  };

  // Feedback
  const addFeedback = (fb) => {
    setFeedback((prev) => [...prev, { ...fb, id: Date.now(), date: new Date().toISOString().split("T")[0] }]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser, login, register, logout,
        publicServices, addService, updateService, deleteService,
        infrastructure, addInfrastructure, updateInfrastructure, deleteInfrastructure,
        amenities,
        issues, addIssue, updateIssueStatus,
        feedback, addFeedback,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
