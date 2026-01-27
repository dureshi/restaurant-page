import "./style.css"
import {loadHome} from "./home.js"
import {loadMenu} from "./menu.js"
import {loadContact} from "./contact.js";

const content = document.querySelector("#content");


function clearTab() {
    content.innerHTML = "";
}

function showTab(tab) {
    content.innerHTML = "";
    content.appendChild(tab());
}

function switchTab(tabs) {
    const navButton = document.querySelectorAll(".nav-button");

    navButton.forEach(button => {
        button.addEventListener("click", () => {
            navButton.forEach((b) => b.classList.remove("active"));

            button.classList.add("active");

            const tabName = button.dataset.tab;

            if (tabs[tabName]) {
                showTab(tabs[tabName]);
            }
        });
    });
}

function startTab() {
    const tabs = {
        home: loadHome,
        menu: loadMenu,
        contact: loadContact
    };
    switchTab(tabs);
    showTab(tabs.home);
}

startTab();