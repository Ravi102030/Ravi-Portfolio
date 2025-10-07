import React from "react";
import TypingText from "./TypingText";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Main.scss';
import avatar from "../assets/images/portfolio_img.png";

function Main() {

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src={avatar} alt="Avatar" />
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/Ravi102030" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/ravi-burman-943536170/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
            {/* <a href="https://leetcode.com/u/raviburman98/" target="_blank" rel="noreferrer"><LeetCodeIcon/>x` */}
          </div>
          <h1><TypingText text="Ravi Burman" /></h1>
          <p>Full Stack Engineer</p>

          <div className="mobile_social_icons">
            <a href="https://github.com/Ravi102030" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/ravi-burman-943536170/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;