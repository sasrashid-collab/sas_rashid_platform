// ========== DRAG & DROP ==========
function setupDragDrop() {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('admin-prod-file');
    
    // کلیک کردن بۆ هەڵبژاردنی فایل
    dropZone.addEventListener('click', function() {
        fileInput.click();
    });
    
    // Drag over
    dropZone.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.style.borderColor = '#d4af37';
        this.style.background = 'rgba(212,175,55,0.1)';
    });
    
    // Drag leave
    dropZone.addEventListener('dragleave', function(e) {
        e.preventDefault();
        this.style.borderColor = '#334155';
        this.style.background = 'transparent';
    });
    
    // Drop
    dropZone.addEventListener('drop', function(e) {
        e.preventDefault();
        this.style.borderColor = '#334155';
        this.style.background = 'transparent';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            fileInput.files = files;
            // نمایش ناوی فایل
            const fileNames = Array.from(files).map(f => f.name).join(', ');
            dropZone.innerHTML = `
                <p style="font-size:30px;">✅</p>
                <p style="color:#10b981;">${files.length} فایل هەڵبژێردرا</p>
                <p style="color:#94a3b8;font-size:13px;">${fileNames}</p>
                <p style="color:#64748b;font-size:12px;">کلیک بکە بۆ گۆڕین</p>
            `;
        }
    });
    
    // هەڵبژاردنی فایل لە ڕێگەی کلیک
    fileInput.addEventListener('change', function() {
        const files = this.files;
        if (files.length > 0) {
            const fileNames = Array.from(files).map(f => f.name).join(', ');
            dropZone.innerHTML = `
                <p style="font-size:30px;">✅</p>
                <p style="color:#10b981;">${files.length} فایل هەڵبژێردرا</p>
                <p style="color:#94a3b8;font-size:13px;">${fileNames}</p>
                <p style="color:#64748b;font-size:12px;">کلیک بکە بۆ گۆڕین</p>
            `;
        }
    });
}

// پەیوەندیکردن کاتێک پەڕە بار دەبێت
document.addEventListener('DOMContentLoaded', function() {
    setupDragDrop();
});