# Enterprise Pharmacy POS System (Odoo 17)

A fully dockerized, end-to-end Point of Sale architecture tailored for a modern pharmacy environment. This project demonstrates backend data modeling, frontend component patching, and UI/UX branding within the Odoo ecosystem.

## 🚀 Technical Highlights
* **Containerized Architecture:** Deployed via Docker Compose with an isolated PostgreSQL database.
* **Database Modeling (Python/ORM):** Extended the core `product.template` model to include regulatory compliance fields (e.g., "Requires Prescription").
* **Frontend Logic (OWL/JavaScript):** Intercepted the core `Order` data model to inject asynchronous UI popups for restricted items, bypassing standard touch-target UI limits.
* **Structural Overrides (XML):** Inherited and modified core POS templates to dynamically inject client branding into the DOM.
* **UI/UX Customization (SCSS):** Replaced the default enterprise aesthetic with a modern, card-based interface featuring soft shadows and hover animations.

## 🛠️ How to Run Locally
1. Clone this repository.
2. Run `docker compose up -d` in the root directory.
3. Access the system at `localhost:8069`.
4. Install the custom `tringledo_theme` module.

## 💡 The A/B Demo
To test the custom prescription logic:
1. Open a new POS Session.
2. Add **Vitamin C Gummies** (Standard Product) -> Item enters cart normally.
3. Add **Pandol 500mg** (Restricted Product) -> System triggers asynchronous prescription verification blocker.