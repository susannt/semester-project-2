import "./style.css";
import { header } from "./js/components/header.js";
import { searchBar } from "./js/components/searchBar.js";

header();

document.querySelector("#search-bar").innerHTML = searchBar();
