import "../../style.css";
import { header } from "../components/header.js";
import { loginUser } from "../../api/auth.js";

const baseUrl = import.meta.env.BASE_URL;

header();

const loginForm = document.querySelector("#login");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;

  try {
    await loginUser(email, password);
    window.location.href = `${baseUrl}index.html`;
  } catch {
    alert("Login failed.");
  }
});
