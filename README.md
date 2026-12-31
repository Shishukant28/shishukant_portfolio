# Shishukant Nirala — Personal Portfolio

A responsive, interactive portfolio highlighting my work across **Cloud Computing, AI/ML, Data Science, Software Engineering, and Robotics**. The site presents selected projects, technical skills, experience, and ways to connect.

<p align="center">
  <a href="https://github.com/Shishukant28/shishukant_portfolio">GitHub Repository</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Shishukant28">GitHub Profile</a>
  &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/shishukant-nirala/">LinkedIn</a>
</p>

> **Portfolio URL:** `https://shishukant28.github.io/shishukant_portfolio/` (available after GitHub Pages is enabled for this repository).

## Screenshots

The following desktop screenshots were supplied as portfolio previews and are included here as image assets. The credentials showcase capture is intentionally omitted because that feature and its assets have been removed from this repository version.

<table>
  <tr>
    <td width="50%">
      <h3>Home</h3>
      <img src="screenshots/01-home.png" alt="Portfolio homepage with interactive portrait and hero navigation" width="100%">
    </td>
    <td width="50%">
      <h3>Selected Projects</h3>
      <img src="screenshots/02-selected-work.png" alt="Selected work section showing the AWS Auto-Healing Web App project card" width="100%">
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>Technical Skills</h3>
      <img src="screenshots/03-skills-toolkit.png" alt="Interactive radial toolkit displaying cloud, development, and AI tools" width="100%">
    </td>
    <td width="50%">
      <h3>Experience & Milestones</h3>
      <img src="screenshots/04-experience-timeline.png" alt="Interactive experience timeline with education and certification milestones" width="100%">
    </td>
  </tr>
  <tr>
    <td colspan="2">
      <h3>Contact</h3>
      <img src="screenshots/05-contact.png" alt="Portfolio contact section with email actions and professional links" width="100%">
    </td>
  </tr>
</table>

## Highlights

- **Interactive hero:** Four presentation modes — Engineer, Portfolio, Cloud, and AI & ML — with a nine-direction gaze-responsive portrait.
- **Project showcase:** A scroll-driven project deck with six project summaries and case-study details.
- **Skills toolkit:** An interactive radial layout featuring 16 technologies and tools.
- **Experience timeline:** Six education, training, and achievement milestones.
- **Contact actions:** Email link, copy-email action, and professional profile links.
- **Live IST clock:** The footer displays the current time in the Asia/Kolkata time zone.
- **Responsive layout:** Dedicated mobile presentation and navigation.

## Featured Projects

| Project | Focus | Technologies |
|---|---|---|
| **ResolveIQ AI** | Enterprise IT service desk, NLP ticket triage, priority routing, and an offline RAG runbook assistant | Python, FastAPI, React, TypeScript, scikit-learn, SQLite, RAG |
| **DrishtiNav** | Vision-based autonomous navigation prototype for a virtual unmanned ground vehicle | Python, ROS 2, Gazebo, Nav2, OpenCV, SLAM |
| **AWS Auto-Healing Web App** | Multi-tier AWS architecture with health monitoring, instance recovery, and DNS failover | AWS VPC, ALB, Auto Scaling, RDS, Route 53, CloudWatch |
| **AWS ML Deployment Pipeline** | Automated ML deployment workflow with secure artifact storage and asynchronous inference | AWS EC2, S3, IAM, ALB, CloudWatch, Python |
| **PulseScope** | Digital-payments market intelligence using PhonePe Pulse data | Python, SQL, Streamlit, Pandas, data visualization |
| **Twiggy Genie & Vision CV** | AI food-discovery application and real-time hand-gesture computer-vision project | JavaScript, Python, OpenCV, MediaPipe, Flask |

## Built With

- **HTML5** for page structure and content.
- **CSS3** for responsive layouts, animations, and visual components.
- **Vanilla JavaScript** for navigation, scroll-driven interactions, project data, skills, timeline, and contact features.
- **Local WebP assets and WOFF2 fonts** for portraits, organization logos, and typography.

The portfolio is a static front-end project. It does not require a framework, package manager, database, or build step.

## Project Structure

```text
shishukant_portfolio/
├── index.html                     # Main page and section markup
├── README.md                      # Project documentation
├── .gitignore                     # Ignores secrets and local-only files
├── assets/
│   ├── logos/                     # Organization logos used in the timeline
│   └── portraits/                 # Profile image and nine gaze views
├── css/
│   ├── fonts.css                  # Local WOFF2 font declarations
│   └── styles.css                 # Layout, responsive styles, and animations
├── screenshots/                   # README portfolio screenshots
└── src/
    ├── data/
    │   └── projects.js             # Project descriptions and case-study content
    └── js/
        ├── utils.js                # Shared DOM, scroll, toast, and clipboard helpers
        ├── hero.js                 # Hero modes and interactive portrait
        ├── work.js                 # Project deck interactions
        ├── experience-skills.js    # Skills toolkit and experience timeline
        ├── contact-footer.js       # Contact actions and live IST clock
        ├── mobile.js               # Mobile layout and navigation
        └── main.js                 # Animation loop and custom cursor
```

## Run Locally

No dependency installation is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Shishukant28/shishukant_portfolio.git
   cd shishukant_portfolio
   ```

2. Start a local web server from the project root:

   ```bash
   python -m http.server 8000
   ```

   On Windows, `py -m http.server 8000` can be used if the Python launcher is installed.

3. Open [http://localhost:8000](http://localhost:8000) in a browser.

You can also open `index.html` directly, but using a local server is recommended for consistent local asset loading.

## Deploy with GitHub Pages

1. Push the project to the `main` branch of this repository.
2. Open **Settings → Pages** in the GitHub repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Once the Pages deployment workflow completes, visit:

   `https://shishukant28.github.io/shishukant_portfolio/`

For a custom domain, register the domain first, then configure the DNS records and verify the domain in GitHub Pages settings. A separate hosting plan is not needed for this static site.

## Repository Safety

- This repository version intentionally excludes certificate/credential images and the credentials showcase feature.
- `.gitignore` excludes common environment files, private keys, local development files, and generated caches.
- Do not commit passwords, API keys, access tokens, private keys, `.env` files, or private documents.
- The portfolio includes public-facing contact and profile information. Review `index.html` before publishing if you want to change what visitors can see.

## Contact

- **Email:** [shishukant.work@gmail.com](mailto:shishukant.work@gmail.com)
- **LinkedIn:** [linkedin.com/in/shishukant-nirala](https://www.linkedin.com/in/shishukant-nirala/)
- **GitHub:** [github.com/Shishukant28](https://github.com/Shishukant28)

---

© Shishukant Nirala. Built with HTML, CSS, and JavaScript.
