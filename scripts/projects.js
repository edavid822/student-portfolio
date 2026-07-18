const projectsDataset = [
    {
        title: "BizConnect",
        category: "business",
        description: "A secure, architecture-optimized professional networking platform custom built for entrepreneurs and corporate operators to manage deal flows.",
        techStack: ["HTML", "CSS", "JavaScript"],
        status: "Completed",
        badgeStyle: "badge-complete"
    },
    {
        title: "MarketPro Analytics",
        category: "tech",
        description: "A highly intuitive marketing analytics computation platform providing real-time data ingestion models and trend optimization graphs.",
        techStack: ["HTML", "CSS", "JavaScript", "Chart.js"],
        status: "Completed",
        badgeStyle: "badge-complete"
    },
    {
        title: "CustomerCare Hub",
        category: "business",
        description: "An enterprise CRM engine constructed to manage dynamic client histories, query pipelines, and SLA escalation paths.",
        techStack: ["HTML", "CSS", "JavaScript"],
        status: "In Progress",
        badgeStyle: "badge-progress"
    },
    {
        title: "LearnLead Engine",
        category: "tech",
        description: "A centralized skill tracking framework map engineered to compute career progression vectors and optimize target professional targets.",
        techStack: ["HTML", "CSS", "JavaScript"],
        status: "Planning",
        badgeStyle: "badge-planning"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('projectsGrid');
    const searchField = document.getElementById('projectSearch');
    const buttons = document.querySelectorAll('.filter-btn');

    if (!grid) return;

    function renderView(items) {
        grid.innerHTML = '';
        if (items.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 3rem; color: var(--text-muted);">No architectural components match the query parameters.</div>`;
            return;
        }

        items.forEach(proj => {
            const card = document.createElement('article');
            card.className = 'project-card';
            
            const tagsMarkup = proj.techStack.map(t => `<span class="tag">${t}</span>`).join('');
            
            card.innerHTML = `
                <div class="project-img-placeholder">${proj.title}</div>
                <div class="project-content">
                    <div class="project-header">
                        <h3 class="project-title">${proj.title}</h3>
                        <span class="badge ${proj.badgeStyle}">${proj.status}</span>
                    </div>
                    <p class="project-desc">${proj.description}</p>
                    <div class="project-tags">${tagsMarkup}</div>
                    <a href="#" class="project-link" onclick="return false;">Initialize Core Interface &rarr;</a>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    function processFilters() {
        const query = searchField.value.toLowerCase().trim();
        const activeFilterBtn = document.querySelector('.filter-btn.active');
        const classification = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';

        const filtered = projectsDataset.filter(item => {
            const matchesCategory = (classification === 'all' || item.category === classification);
            const matchesSearch = item.title.toLowerCase().includes(query) || 
                                  item.description.toLowerCase().includes(query) ||
                                  item.techStack.some(t => t.toLowerCase().includes(query));
            return matchesCategory && matchesSearch;
        });

        renderView(filtered);
    }

    if (searchField) {
        searchField.addEventListener('input', processFilters);
    }

    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            buttons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            processFilters();
        });
    });

    renderView(projectsDataset);
});