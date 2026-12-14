import "../../style.css";
import { header } from "../components/header.js";
import { searchBar } from "../components/searchBar.js";

document.querySelector("#header").innerHTML = header();
document.querySelector("#search-bar").innerHTML = searchBar();
