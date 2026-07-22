// ========== ADMIN: زیادکردنی بەرهەم ==========
function adminAddProduct() {
    const name = document.getElementById('admin-prod-name').value.trim();
    const desc = document.getElementById('admin-prod-desc').value.trim();
    const price = document.getElementById('admin-prod-price').value.trim();
    const category = document.getElementById('admin-prod-category').value;
    const icon = document.getElementById('admin-prod-icon').value.trim() || '📦';
    const fileInput = document.getElementById('admin-prod-file');
    
    if (!name || !price) {
        alert('تکایە ناو و نرخی بەرهەمەکە پڕ بکەوە');
        return;
    }

 // زیادکردنی بەشی زیادکردنی بەرهەم لە Admin Panelـدا
html += `
    <h3 style="color:#d4af37;">📦 زیادکردنی بەرهەمی نوێ (ئەدمین)</h3>
    <div style="background:#0f172a;padding:15px;border-radius:10px;margin-bottom:20px;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div><label style="color:#94a3b8;font-size:12px;">ناو</label><input type="text" id="admin-prod-name" style="width:100%;padding:8px;background:#1e293b;border:1px solid #334155;border-radius:6px;color:#fff;"></div>
            <div><label style="color:#94a3b8;font-size:12px;">نرخ</label><input type="number" id="admin-prod-price" style="width:100%;padding:8px;background:#1e293b;border:1px solid #334155;border-radius:6px;color:#fff;"></div>
        </div>
        <div style="margin-top:10px;"><label style="color:#94a3b8;font-size:12px;">وەسف</label><textarea id="admin-prod-desc" style="width:100%;padding:8px;background:#1e293b;border:1px solid #334155;border-radius:6px;color:#fff;height:50px;"></textarea></div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:10px;">
            <div><label style="color:#94a3b8;font-size:12px;">پۆل</label>
                <select id="admin-prod-category" style="width:100%;padding:8px;background:#1e293b;border:1px solid #334155;border-radius:6px;color:#fff;">
                    <option value="app">ئەپ</option><option value="game">یاری</option><option value="system">سیستەم</option><option value="template">قالب</option>
                </select>
            </div>
            <div><label style="color:#94a3b8;font-size:12px;">ئایکۆن</label><input type="text" id="admin-prod-icon" value="📦" style="width:100%;padding:8px;background:#1e293b;border:1px solid #334155;border-radius:6px;color:#fff;"></div>
            <div style="display:flex;align-items:end;">
                <button onclick="adminAddProduct()" style="width:100%;padding:8px;background:#d4af37;color:#0a0e27;border:none;border-radius:6px;cursor:pointer;">📤 زیادکردن</button>
            </div>
        </div>
        <div style="margin-top:10px;border:2px dashed #334155;border-radius:8px;padding:15px;text-align:center;cursor:pointer;" id="admin-drop-zone">
            <p style="color:#94a3b8;font-size:13px;">📤 فایل ڕاکێشە بۆ ئێرە (ئەپ، یاری، سیستەم)</p>
            <input type="file" id="admin-prod-file" style="display:none;">
        </div>
    </div>
`;   
    // ئەگەر فایلێک هەڵبژێردرابوو
    let fileData = null;
    let fileType = null;
    let fileName = null;
    
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        fileName = file.name;
        fileType = file.type;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            fileData = e.target.result; // Base64
            saveProductWithFile(name, desc, price, category, icon, fileData, fileName, fileType);
        };
        reader.readAsDataURL(file);
    } else {
        saveProductWithFile(name, desc, price, category, icon, null, null, null);
    }
}

function saveProductWithFile(name, desc, price, category, icon, fileData, fileName, fileType) {
    const newProduct = {
        id: Date.now(),
        name: name,
        desc: desc,
        price: Number(price),
        category: category,
        icon: icon,
        authorId: 0, // ئەدمین
        authorName: 'SAS.RASHID (ئەدمین)',
        share: 0, // ئەدمین هیچ بەشێک نادات
        createdAt: new Date().toISOString(),
        status: 'approved', // بەرهەمی ئەدمین ڕاستەوخۆ پەسەندە
        aiGenerated: false,
        isAdminProduct: true,
        fileData: fileData, // Base64
        fileName: fileName,
        fileType: fileType
    };
    
    products.push(newProduct);
    saveAll();
    alert('✅ بەرهەم بە سەرکەوتوویی زیاد کرا!');
    
    // ڕوونکردنەوەی فۆرم
    ['admin-prod-name', 'admin-prod-desc', 'admin-prod-price'].forEach(id => {
        document.getElementById(id).value = '';
    });
    document.getElementById('admin-prod-file').value = '';
    
    // نوێکردنەوەی لیستی بەرهەمەکان
    renderAllProducts();
}