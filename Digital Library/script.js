let materials = [
    {
        id: 1,
        title: "Introduction to HTML",
        author: "Jane Doe",
        subject: "Web Design",
        file: "intro_html.pdf"
    },
    {
        id: 2,
        title: "JavaScript Basics",
        author: "John Smith",
        subject: "Programming",
        file: "js_basics.pdf"
    },
    {
        id: 3,
        title: "Mathematics for Grade 12",
        author: "Dr. Lee",
        subject: "Math",
        file: "grade12_math.pdf"
    },
    {
        id: 4,
        title: "Biology Lecture Notes",
        author: "Prof. Green",
        subject: "Science",
        file: "bio_notes.pdf"
    }
];

function displayMaterials(list = materials) {
    const container = document.getElementById('materialsList');
    container.innerHTML = ''; 

    if (list.length === 0) {
        container.innerHTML = '<div class="no-results">🔍 No materials found. Try a different search.</div>';
        return;
    }

    list.forEach(material => {
        const card = document.createElement('div');
        card.className = 'material-card';
        card.innerHTML = `
            <h3>${material.title}</h3>
            <p><strong>Author:</strong> ${material.author}</p>
            <p><strong>Subject:</strong> ${material.subject}</p>
            <div class="actions">
                <button onclick="viewMaterial('${material.file}')">👁️ View</button>
                <button onclick="downloadMaterial('${material.file}')">⬇️ Download</button>
            </div>
        `;
        container.appendChild(card);
    });
}

document.getElementById('searchInput').addEventListener('input', function() {
    const query = this.value.toLowerCase().trim();
    
    if (!query) {
        displayMaterials();
        return;
    }

    const filtered = materials.filter(material => 
        material.title.toLowerCase().includes(query) ||
        material.author.toLowerCase().includes(query) ||
        material.subject.toLowerCase().includes(query)
    );

    displayMaterials(filtered);
});

function addMaterial() {
    const title = document.getElementById('titleInput').value.trim();
    const author = document.getElementById('authorInput').value.trim();
    const subject = document.getElementById('subjectInput').value.trim();

    if (!title || !author || !subject) {
        alert("Please fill all fields!");
        return;
    }

    const newId = materials.length + 1;
    const newFile = title.replace(/\s+/g, '_').toLowerCase() + '.pdf';

    materials.push({
        id: newId,
        title: title,
        author: author,
        subject: subject,
        file: newFile
    });

    document.getElementById('titleInput').value = '';
    document.getElementById('authorInput').value = '';
    document.getElementById('subjectInput').value = '';

    displayMaterials();
    alert(`✅ "${title}" uploaded successfully!`);
}

function viewMaterial(filename) {
    alert(`📄 Opening "${filename}"... (Open the PDF in browser)`);
}

function downloadMaterial(filename) {
    alert(`⬇️ Downloading "${filename}"... (File download)`);
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
}

document.addEventListener('DOMContentLoaded', () => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        document.body.classList.add('dark-mode');
    }

    displayMaterials();
});