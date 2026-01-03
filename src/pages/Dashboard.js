import React from "react";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      
      {/* Top Bar */}
      <div className="topbar">
        <h2>Club Activity Management System</h2>
        <button className="logout">Logout</button>
      </div>

      {/* Main Content */}
      <div className="content">

        {/* Sidebar */}
        <div className="sidebar">
          <h3>Menu</h3>
          <ul>
            <li>Dashboard</li>
            <li>Clubs</li>
            <li>Events</li>
            <li>My Activities</li>
            <li>Reports</li>
          </ul>
        </div>

        {/* Main Area */}
        <div className="main">
          <h2>Welcome Back 👋</h2>

          {/* Info Cards */}
          <div className="cards">
            <div className="card">
              <h3>Total Clubs</h3>
              <p>8</p>
            </div>

            <div className="card">
              <h3>Upcoming Events</h3>
              <p>5</p>
            </div>

            <div className="card">
              <h3>My Registrations</h3>
              <p>3</p>
            </div>

            <div className="card">
              <h3>Certificates</h3>
              <p>2</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="activity">
            <h3>Recent Activities</h3>
            <table>
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Club</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Web Dev Workshop</td>
                  <td>Coding Club</td>
                  <td>02 Aug 2025</td>
                  <td>Registered</td>
                </tr>
                <tr>
                  <td>Music Fiesta</td>
                  <td>Music Club</td>
                  <td>05 Aug 2025</td>
                  <td>Attended</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
