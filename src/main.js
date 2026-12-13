import App from "@/App.vue";
import "@/assets/css/app.css";
import { vReveal } from "@/composables/useReveal";
import router from "@/router";
import { createApp, createSSRApp } from "vue";
import { MotionPlugin } from "@vueuse/motion";

const container = document.getElementById("app");
// Production ships prerendered HTML: hydrate it instead of throwing it away.
// In dev the container is empty, so a normal mount is used.
const app = container.firstElementChild ? createSSRApp(App) : createApp(App);

app.directive("reveal", vReveal);
app.use(MotionPlugin);
app.use(router);

router.isReady().then(() => app.mount("#app"));
