import React, { useState } from "react";
import UserProfile from "./UserProfile";
import profilePic from "./assets/mine.jpg"; // 👈 import your image

function App() {
  // Profile data (using state so we can edit later)
  const [user, setUser] = useState({
    name: "Malini R",
    age: 21,
    email: "malini@gmail.com",
    phone: "+91 98765 43210",
    location: "Tamil Nadu, India",
    bio: "IT student, web developer, and technology enthusiast.",
    profilePic: profilePic  // 👈 using local image
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  return (
    <div style={{ backgroundColor: "#f4f4f4", minHeight: "100vh", padding: "30px" }}>
      {!isEditing ? (
        <UserProfile 
          name={user.name}
          age={user.age}
          email={user.email}
          phone={user.phone}
          location={user.location}
          bio={user.bio}
          profilePic={user.profilePic}
          onEdit={() => setIsEditing(true)}
        />
      ) : (
        <form style={styles.form} onSubmit={handleSave}>
          <h2>Edit Profile</h2>
          <input type="text" name="name" value={user.name} onChange={handleChange} placeholder="Name" />
          <input type="number" name="age" value={user.age} onChange={handleChange} placeholder="Age" />
          <input type="email" name="email" value={user.email} onChange={handleChange} placeholder="Email" />
          <input type="text" name="phone" value={user.phone} onChange={handleChange} placeholder="Phone" />
          <input type="text" name="location" value={user.location} onChange={handleChange} placeholder="Location" />
          <textarea name="bio" value={user.bio} onChange={handleChange} placeholder="Bio" />
          <button type="submit">Save</button>
        </form>
      )}
    </div>
  );
}

const styles = {
  form: {
    width: "320px",
    margin: "20px auto",
    padding: "20px",
    borderRadius: "12px",
    backgroundColor: "#fff",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  }
};

export default App;
