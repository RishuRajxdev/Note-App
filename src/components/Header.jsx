import React from "react";

function Header({ onToggleTheme, darkMode }) {
    return (
        <nav className="bar">
            <h1>AtNote</h1>
            <div className="navRight">
                <ul className="list">
                    <li>Recent</li>
                    <li>About</li>
                </ul>
                <button className="themeToggle" onClick={onToggleTheme}>
                    {darkMode ? "Light mode" : "Dark mode"}
                </button>
            </div>
        </nav>
    );
}

export default Header;