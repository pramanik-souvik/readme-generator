document.addEventListener('DOMContentLoaded', function() {
    const copyBtn = document.getElementById('copy-btn');
    const resetBtn = document.getElementById('reset-btn');
    const preview = document.getElementById('preview');
    const toast = document.getElementById('toast');
    const techSelect = document.getElementById('technologies');
    const themeSelect = document.getElementById('theme');
    const downloadBtn = document.getElementById('download-btn');
    const generateBtn = document.getElementById('generate-btn');

    let markdownContent = '';

    const choices = new Choices(techSelect, { removeItemButton: true, searchEnabled: true });

    const techLogos = {
        "HTML": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
        "CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
        "JavaScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        "TypeScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        "Python": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        "NumPy": "https://numpy.org/images/logo.svg",
        "Pandas": "https://pandas.pydata.org/static/img/pandas_white.svg",
        "Matplotlib": "https://matplotlib.org/_static/images/logo2.svg",
        "Seaborn": "https://seaborn.pydata.org/_images/logo-mark-lightbg.svg",
        "PyTorch": "https://pytorch.org/assets/images/pytorch-logo.png",
        "Transformers": "https://huggingface.co/front/assets/huggingface_logo.svg",
        "React": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        "Java": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
        "C": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
        "C++": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
        "C#": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
        "Ruby": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg",
        "Rails": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rails/rails-original-wordmark.svg",
        "Rust": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg",
        "R": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg",
        "Go": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
        "Kotlin": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
        "Swift": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
        "Julia": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/julia/julia-original.svg",
        "ObjectiveC": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/objectivec/objectivec-plain.svg",
        "Spring Boot": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
    };

    themeSelect?.addEventListener('change', () => {
        document.documentElement.setAttribute('data-theme', themeSelect.value);
    });

    const fields = [
        'project-title','project-description','project-features','installation','usage',
        'license','author','github-username','email','screenshot','live-demo','contribution'
    ];

    function updatePreview() {
        const title = document.getElementById('project-title').value || 'Project Title';
        const description = document.getElementById('project-description').value || 'A brief description of your project.';
        const features = document.getElementById('project-features').value;
        const installation = document.getElementById('installation').value;
        const usage = document.getElementById('usage').value;
        const license = document.getElementById('license').value;
        const author = document.getElementById('author').value;
        const githubUsername = document.getElementById('github-username').value;
        const email = document.getElementById('email').value;
        const screenshot = document.getElementById('screenshot')?.value;
        const liveDemo = document.getElementById('live-demo')?.value;
        const contribution = document.getElementById('contribution')?.value;
        const technologies = choices.getValue(true);

        let content = `# ${title}\n\n`;
        if(license) content += `![License](https://img.shields.io/badge/license-${license}-blue.svg)\n\n`;
        content += `## Description\n\n${description}\n\n`;

        if(features){
            content += `## Features\n\n`;
            features.split('\n').filter(f => f.trim() !== '').forEach(f => content += `- ${f}\n`);
            content += '\n';
        }

        // Logos are shown in the on-page preview only; they are not part of the exported Markdown.
        let logosHTML = '';
        let logosInsertAt = -1;
        if(technologies.length>0){
            content += `## Technologies Used\n\n`;
            technologies.forEach(t => {
                if(techLogos[t]) logosHTML += `<img src="${techLogos[t]}" alt="${t}" title="${t}" style="height:25px;margin-right:5px;margin-bottom:5px;">`;
                content += `![${t}](https://img.shields.io/badge/-${encodeURIComponent(t)}-blue?style=flat-square) `;
            });
            content += '\n\n';
            logosInsertAt = content.length;
        }

        if(screenshot) content += `![Project Screenshot](${screenshot})\n\n`;
        if(liveDemo) content += `[Live Demo](${liveDemo})\n\n`;
        if(installation) content += `## Installation\n\n${installation}\n\n`;
        if(usage) content += `## Usage\n\n${usage}\n\n`;
        if(contribution) content += `## Contribution\n\n${contribution}\n\n`;
        if(license) content += `## License\n\nThis project is licensed under the ${license} License.\n\n`;
        if(author||githubUsername||email){
            content += `## Contact\n\n`;
            if(author) content += `- **Author**: ${author}\n`;
            if(githubUsername) content += `- **GitHub**: [${githubUsername}](https://github.com/${githubUsername})\n`;
            if(email) content += `- **Email**: ${email}\n`;
        }

        markdownContent = content;

        // Render the full README so every section appears in the preview, not just the first few.
        const previewMarkdown = (logosHTML && logosInsertAt >= 0)
            ? content.slice(0, logosInsertAt) + `<p>${logosHTML}</p>\n\n` + content.slice(logosInsertAt)
            : content;
        preview.innerHTML = marked.parse(previewMarkdown);
        preview.classList.add('show');
    }

    fields.forEach(id => {
        const el = document.getElementById(id);
        if(el) el.addEventListener('input', updatePreview);
    });

    techSelect.addEventListener('change', updatePreview);
    // License is a <select>, so it fires 'change' (not 'input') in most browsers.
    document.getElementById('license').addEventListener('change', updatePreview);

    generateBtn?.addEventListener('click', () => {
        updatePreview();
        preview.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    copyBtn.addEventListener('click', () => {
        if(!markdownContent) return;
        navigator.clipboard.writeText(markdownContent).then(()=>{
            toast.classList.add('show');
            setTimeout(()=>toast.classList.remove('show'),3000);
        });
    });

    resetBtn.addEventListener('click', ()=>{
        document.querySelectorAll('input, textarea').forEach(i=>i.value='');
        choices.removeActiveItems();
        document.getElementById('license').value='';
        themeSelect?.value && document.documentElement.setAttribute('data-theme', themeSelect.value);
        preview.innerHTML = `<p>Click "Generate README" to see your project preview here.</p>`;
        preview.classList.remove('show');
        markdownContent='';
    });

    downloadBtn?.addEventListener('click', ()=>{
        if(!markdownContent) return;
        const blob = new Blob([markdownContent], {type:'text/markdown'});
        const url = URL.createObjectURL(blob);
        const a=document.createElement('a');
        a.href=url; a.download='README.md';
        a.click();
        URL.revokeObjectURL(url);
    });
});