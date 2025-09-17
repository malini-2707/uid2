import React from "react";

function UserProfile(props) {
  return (
    <div style={styles.card}>
      {/* Profile Picture */}
      <img
        src={props.profilePic}
        alt={props.name}
        style={styles.image}
      />

      {/* User Info */}
      <h2>{props.name}</h2>
      <p><strong>Age:</strong> {props.age}</p>
      <p><strong>Email:</strong> {props.email}</p>
      <p><strong>Phone:</strong> {props.phone}</p>
      <p><strong>Location:</strong> {props.location}</p>
      <p><strong>Bio:</strong> {props.bio}</p>

      {/* Edit Button */}
      <button style={styles.button} onClick={props.onEdit}>
        Edit Profile
      </button>
    </div>
  );
}

const styles = {
  card: {
    width: "320px",
    margin: "20px auto",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
    textAlign: "center",
    backgroundColor: "#fff",
    fontFamily: "Arial, sans-serif",
  },
  image: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    marginBottom: "15px",
    objectFit: "cover",
    border: "3px solid #6200ea",
  },
  button: {
    marginTop: "15px",
    padding: "8px 16px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#6200ea",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px",
  }
};

export default UserProfile;
