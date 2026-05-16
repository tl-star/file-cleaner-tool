let cleanedData = null;
let fileName = "";

document.getElementById('cleanBtn').addEventListener('click', function() {
    const file = document.getElementById('fileInput').files[0];
    if (!file) {
        alert("Please select a file first");
        return;
    }

    fileName = file.name.replace(/\.[^/.]+$/, "") + "_cleaned.csv";

    const reader = new FileReader();
    reader.onload = function(e) {
        const content = e.target.result;
        const lines = content.split(/\r?\n/);
        
        let cleanedLines = [];
        for (let line of lines) {
            let cleanedLine = line.replace(/\s*,\s*/g, ',').trim();
            if (cleanedLine !== "" && cleanedLine !== ",") {
                let values = cleanedLine.split(',');
                let hasData = values.some(v => v.trim() !== "");
                if (hasData) {
                    cleanedLines.push(cleanedLine);
                }
            }
        }

        cleanedData = cleanedLines.join('\n');
        
        document.getElementById('preview').innerHTML = `
            <strong>✅ Cleaned Successfully!</strong><br>
            Original rows: ${lines.length}<br>
            Cleaned rows: ${cleanedLines.length}<br>
            <pre style="background:#eee;padding:10px;margin-top:10px;overflow-x:auto">${cleanedData.substring(0, 500)}${cleanedData.length > 500 ? '...' : ''}</pre>
        `;
        
        document.getElementById('downloadBox').style.display = 'block';
    };
    
    reader.readAsText(file, "UTF-8");
});

document.getElementById('downloadBtn').addEventListener('click', function() {
    if (!cleanedData) return;
    
    const blob = new Blob([cleanedData], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});
