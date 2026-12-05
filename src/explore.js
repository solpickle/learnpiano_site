import { exploreTopics } from "../content/curriculum.js";

document.querySelector("#explore-topics").innerHTML = exploreTopics.map((topic) => `<li><span><strong>${topic.title}</strong><small>${topic.description}</small></span><span class="availability">Planned</span></li>`).join("");
