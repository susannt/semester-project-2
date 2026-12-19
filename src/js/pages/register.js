import "../../style.css";
import { header } from "../components/header.js";
import { registerUser, loginUser } from "../../api/auth.js";

const baseUrl = import.meta.env.BASE_URL;

header();

const registerForm = document.querySelector("#register");

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;

  try {
    await registerUser(name, email, password);
    await loginUser(email, password);
    window.location.href = `${baseUrl}index.html`;
  } catch {
    alert("Registration failed.");
  }
});
