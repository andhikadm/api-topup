const endpoints = [
    {
        id: "mobile-legends",
        name: "Mobile Legends",
        url: "/api/v1/games/mobile-legends/check-user",
        desc: "Validates Mobile Legends User ID and Zone ID.",
        fields: [
            { name: "userId", type: "text", placeholder: "e.g., 12345678", label: "User ID" },
            { name: "zoneId", type: "text", placeholder: "e.g., 1234", label: "Zone ID" }
        ]
    },
    {
        id: "free-fire",
        name: "Free Fire",
        url: "/api/v1/games/free-fire/check-user",
        desc: "Validates Free Fire User ID.",
        fields: [
            { name: "userId", type: "text", placeholder: "e.g., 1234567890", label: "User ID" }
        ]
    },
    {
        id: "magic-chess",
        name: "Magic Chess",
        url: "/api/v1/games/magic-chess/check-user",
        desc: "Validates Magic Chess User ID and Zone ID.",
        fields: [
            { name: "userId", type: "text", placeholder: "e.g., 12345678", label: "User ID" },
            { name: "zoneId", type: "text", placeholder: "e.g., 1234", label: "Zone ID" }
        ]
    },
    {
        id: "pubg-mobile",
        name: "PUBG Mobile",
        url: "/api/v1/games/pubg-mobile/check-user",
        desc: "Validates PUBG Mobile User ID.",
        fields: [
            { name: "userId", type: "text", placeholder: "e.g., 5123456789", label: "User ID" }
        ]
    },
    {
        id: "genshin-impact",
        name: "Genshin Impact",
        url: "/api/v1/games/genshin-impact/check-user",
        desc: "Validates Genshin Impact User ID and Server.",
        fields: [
            { name: "userId", type: "text", placeholder: "e.g., 800123456", label: "User ID" },
            { name: "serverId", type: "text", placeholder: "e.g., os_asia", label: "Server ID" }
        ]
    },
    {
        id: "honkai-starrail",
        name: "Honkai Star Rail",
        url: "/api/v1/games/honkai-starrail/check-user",
        desc: "Validates Honkai Star Rail User ID and Server.",
        fields: [
            { name: "userId", type: "text", placeholder: "e.g., 800123456", label: "User ID" },
            { name: "serverId", type: "text", placeholder: "e.g., prod_official_asia", label: "Server ID" }
        ]
    },
    {
        id: "honor-of-kings",
        name: "Honor of Kings",
        url: "/api/v1/games/honor-of-kings/check-user",
        desc: "Validates Honor of Kings User ID.",
        fields: [
            { name: "userId", type: "text", placeholder: "e.g., 1234567890", label: "User ID" }
        ]
    }
];

let currentEndpoint = null;

document.addEventListener("DOMContentLoaded", () => {
    initSidebar();
    loadWelcomePage();
});

function initSidebar() {
    const list = document.getElementById("endpoint-list");
    
    // Add Welcome Item
    const welcomeLi = document.createElement("li");
    welcomeLi.className = "active";
    welcomeLi.innerHTML = `<a href="#" data-id="welcome">🚀 Getting Started</a>`;
    list.appendChild(welcomeLi);

    // Add Game Endpoints
    endpoints.forEach(ep => {
        const li = document.createElement("li");
        li.innerHTML = `<a href="#" data-id="${ep.id}">🎮 ${ep.name}</a>`;
        list.appendChild(li);
    });

    // Event Delegation for Sidebar
    list.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            e.preventDefault();
            const id = e.target.getAttribute("data-id");
            
            // Update Active State
            list.querySelectorAll("li").forEach(el => el.classList.remove("active"));
            e.target.parentElement.classList.add("active");

            if (id === "welcome") {
                loadWelcomePage();
            } else {
                loadEndpoint(id);
            }
        }
    });
}

function loadWelcomePage() {
    currentEndpoint = null;
    document.getElementById("page-title").textContent = "Getting Started";
    const contentArea = document.getElementById("content-area");
    const template = document.getElementById("tpl-welcome").content.cloneNode(true);
    contentArea.innerHTML = "";
    contentArea.appendChild(template);
}

function loadEndpoint(id) {
    currentEndpoint = endpoints.find(ep => ep.id === id);
    if (!currentEndpoint) return;

    document.getElementById("page-title").textContent = currentEndpoint.name;
    
    const contentArea = document.getElementById("content-area");
    const template = document.getElementById("tpl-endpoint").content.cloneNode(true);
    contentArea.innerHTML = "";
    contentArea.appendChild(template);

    // Populate Endpoint Info
    document.getElementById("ep-url").textContent = currentEndpoint.url;
    document.getElementById("ep-desc").textContent = currentEndpoint.desc;

    // Generate Form Inputs
    const formInputs = document.getElementById("form-inputs");
    currentEndpoint.fields.forEach(field => {
        const group = document.createElement("div");
        group.className = "form-group";
        group.innerHTML = `
            <label for="input-${field.name}">${field.label}</label>
            <input type="${field.type}" id="input-${field.name}" name="${field.name}" placeholder="${field.placeholder}" required autocomplete="off">
        `;
        formInputs.appendChild(group);
    });

    updateCodeSample();

    // Listen to input changes to update Code Sample live
    const form = document.getElementById("api-form");
    form.addEventListener("input", updateCodeSample);
    form.addEventListener("submit", handleApiRequest);
}

function updateCodeSample() {
    if (!currentEndpoint) return;
    
    const body = {};
    currentEndpoint.fields.forEach(field => {
        const input = document.getElementById(`input-${field.name}`);
        body[field.name] = input ? input.value : "";
    });

    const code = document.getElementById("req-code-sample");
    if (code) {
        code.textContent = JSON.stringify(body, null, 2);
    }
}

async function handleApiRequest(e) {
    e.preventDefault();
    if (!currentEndpoint) return;

    const btn = document.getElementById("btn-submit");
    const loader = btn.querySelector(".loader");
    const span = btn.querySelector("span");
    const resBody = document.getElementById("res-body");
    const resStatus = document.getElementById("res-status");

    // Build Request Body
    const body = {};
    currentEndpoint.fields.forEach(field => {
        const input = document.getElementById(`input-${field.name}`);
        body[field.name] = input.value;
    });

    // UI Loading State
    btn.disabled = true;
    span.textContent = "Sending...";
    loader.classList.remove("hidden");
    resStatus.textContent = "Fetching...";
    resStatus.className = "status-code";
    resBody.textContent = "Loading data...";

    try {
        const response = await fetch(currentEndpoint.url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();
        
        // Update Response Status
        resStatus.textContent = `${response.status} ${response.statusText}`;
        if (response.ok) {
            resStatus.classList.add("success");
        } else {
            resStatus.classList.add("error");
        }

        // Output JSON beautifully
        resBody.textContent = JSON.stringify(data, null, 2);

    } catch (error) {
        resStatus.textContent = "Network Error";
        resStatus.classList.add("error");
        resBody.textContent = JSON.stringify({
            error: true,
            message: error.message || "Failed to fetch from the server."
        }, null, 2);
    } finally {
        // Reset UI
        btn.disabled = false;
        span.textContent = "Send Request";
        loader.classList.add("hidden");
    }
}
