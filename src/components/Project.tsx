import React from "react";
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Personal Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <a href="https://github.com/Ravi102030/ShoppingCart.github.io" target="_blank" rel="noreferrer"><div className="project-image blank" aria-hidden></div></a>
                <a href="https://github.com/Ravi102030/ShoppingCart.github.io" target="_blank" rel="noreferrer"><h2>Shopping Cart</h2></a>
                    <p>Built an e-commerce shopping cart with Angular featuring Admin & User access, 
                        reusable UI components, and a secure multi-currency payment gateway for seamless transactions.
                    </p>
            </div>
            <div className="project">
                <a href="#" target="_blank" rel="noreferrer"><div className="project-image blank" aria-hidden></div></a>
                <a href="#" target="_blank" rel="noreferrer"><h2>Word Race Game</h2></a>
                <p>Developed "Word Race," a typing game built with React and Redux to improve speed and accuracy. 
                    Words appear progressively faster, with performance tracked and stored in Local Storage, 
                    all styled using HTML, CSS, and Bootstrap for responsiveness.
                </p>
            </div>
            <div className="project">
                <a href="#" target="_blank" rel="noreferrer"><div className="project-image blank" aria-hidden></div></a>
                <a href="#" target="_blank" rel="noreferrer"><h2>BookMyShow Seat Arrangement System</h2></a>
                <p>Built a BookMyShow-inspired seat arrangement system using Angular with real-time seat 
                selection, visual indicators, and dynamic pricing. Designed a responsive layout with 
                persistent booking data for a seamless user experience across devices.
                </p>
            </div>
            <div className="project">
                <a href="https://www.datumlearn.com/" target="_blank" rel="noreferrer"><div className="project-image blank" aria-hidden></div></a>
                <a href="https://www.datumlearn.com/" target="_blank" rel="noreferrer"><h2>Weather Forecasting Web App</h2></a>
                <p>Developed a Weather Forecasting Web App using JavaScript, HTML, and CSS, 
                integrated with the Google Weather API to deliver real-time weather updates. 
                Designed a clean and responsive interface for an intuitive user experience.
                </p>
            </div>
        </div>
    </div>
    );
}

export default Project;