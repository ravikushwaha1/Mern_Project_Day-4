import React from "react";
import { BiSolidSchool } from "react-icons/bi";
import { FaChalkboardTeacher, FaBookReader } from "react-icons/fa";
import { SiGooglescholar } from "react-icons/si";
import styles from "./Glance-by-style.js";

const GlanceByComponent = () => {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <p style={styles.title}>
          Impact at a <span style={styles.highlight}>Glance</span>
        </p>
      </div>
      
      <div style={styles.gridContainer}>
        {/* First Row */}
        <div style={styles.gridRow}>
          {/* Top Left - Colleges */}
          <div style={{...styles.gridItem, ...styles.pink}}>
            <div style={styles.content}>
              <div>
                <div style={styles.number}>100+</div>
                <div style={styles.label}>Colleges</div>
              </div>
              <BiSolidSchool size={50} style={styles.icon} />
            </div>
          </div>

          {/* Top Right - Study Materials */}
          <div style={{...styles.gridItem, ...styles.orange}}>
            <div style={styles.content}>
              <div>
                <div style={styles.number}>1000+</div>
                <div style={styles.label}>Study Materials</div>
              </div>
              <FaBookReader size={50} style={styles.icon} />
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div style={styles.gridRow}>
          {/* Bottom Left - Students */}
          <div style={{...styles.gridItem, ...styles.blue}}>
            <div style={styles.content}>
              <div>
                <div style={styles.number}>1,00,000</div>
                <div style={styles.label}>Students</div>
              </div>
              <SiGooglescholar size={50} style={styles.icon} />
            </div>
          </div>

          {/* Bottom Right - Professional Trainers */}
          <div style={{...styles.gridItem, ...styles.green}}>
            <div style={styles.content}>
              <div>
                <div style={styles.number}>150</div>
                <div style={styles.label}>Professional Trainers</div>
              </div>
              <FaChalkboardTeacher size={50} style={styles.icon} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlanceByComponent;