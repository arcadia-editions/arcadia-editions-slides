import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-700.css";
import "./theme.css";

// ?embedded=true: deck shown inside another page. See the controls rule in theme.css.
document.documentElement.classList.toggle("embedded", new URLSearchParams(location.search).has("embedded"));
