// === 1. التنقل بين الصفحات ===
function switchPage(pageId) {
    // إخفاء كل الصفحات
    document.querySelectorAll('.page-view').forEach(page => {
        page.style.display = 'none';
        page.classList.remove('active');
    });

    // إظهار الصفحة المطلوبة
    const target = document.getElementById(pageId);
    if(target) {
        target.style.display = 'block';
        setTimeout(() => target.classList.add('active'), 10);
    }

    // تحديث القائمة العلوية
    document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
    // (يمكنك إضافة منطق لتحديد الزر النشط هنا)
}

// === 2. التنقل بين اللابات ===
function showLab(id) {
    document.querySelectorAll('.lab-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(id).classList.add('active');
    event.currentTarget.classList.add('active');
}

// === 3. منطق لاب SQL Injection ===
function runSQL() {
    const input = document.getElementById('sql-input').value;
    const logs = document.getElementById('sql-logs');
    
    logs.innerHTML += "<div>> Received Query: SELECT * FROM users WHERE user='" + input + "'</div>";
    logs.scrollTop = logs.scrollHeight;

    setTimeout(() => {
        if(input.includes("' OR 1=1") || input.includes("' OR '1'='1")) {
            logs.innerHTML += "<div style='color:#00ff41; font-weight:bold;'>> [SUCCESS] Authentication Bypassed!</div>";
            logs.innerHTML += "<div style='color:#58a6ff;'>> Dumping Database...</div>";
            logs.innerHTML += "<div>> User: Admin | Pass: 1234</div>";
            alert("تم الاختراق بنجاح! لقد تجاوزت المصادقة.");
        } else {
            logs.innerHTML += "<div style='color:red;'>> [ERROR] Access Denied. User not found.</div>";
        }
        logs.scrollTop = logs.scrollHeight;
    }, 600);
}

// === 4. منطق لاب Brute Force ===
function runBruteForce() {
    const logs = document.getElementById('bf-logs');
    const progress = document.getElementById('bf-progress');
    const passwords = ["admin", "123456", "dragon", "qwerty", "master", "password123"];
    let i = 0;
    
    logs.innerHTML = "<div>> Starting Dictionary Attack...</div>";
    
    let interval = setInterval(() => {
        if(i < passwords.length) {
            logs.innerHTML += `<div>> Trying: ${passwords[i]} ... <span style='color:red'>[FAIL]</span></div>`;
            progress.style.width = ((i+1) / passwords.length * 100) + "%";
            logs.scrollTop = logs.scrollHeight;
            i++;
        } else {
            clearInterval(interval);
            logs.innerHTML += "<div style='color:#00ff41; font-weight:bold;'>> [SUCCESS] Password Found: password123</div>";
            logs.innerHTML += "<div>> Access Granted.</div>";
            logs.scrollTop = logs.scrollHeight;
            alert("تم العثور على كلمة المرور!");
        }
    }, 500);
}

// === 5. منطق لاب XSS ===
function runXSS() {
    const input = document.getElementById('xss-input').value;
    const display = document.getElementById('xss-display');
    const logs = document.getElementById('xss-logs');
    
    // إضافة التعليق للشاشة
    display.innerHTML += `<div style="border-bottom:1px solid #333; padding:5px;">ضيف: ${input}</div>`;
    
    logs.innerHTML += "<div>> New Input detected...</div>";
    
    if(input.includes("<script>") && input.includes("</script>")) {
        setTimeout(() => {
            logs.innerHTML += "<div style='color:red;'>> [ALERT] Malicious Script Executed!</div>";
            alert("⚠️ Hacked! \nتم تنفيذ كود JavaScript بنجاح.");
        }, 300);
    } else {
        logs.innerHTML += "<div>> Text rendered safely.</div>";
    }
    logs.scrollTop = logs.scrollHeight;
}

// === 6. منطق لاب Phishing ===
function checkPhishing(action) {
    const logs = document.getElementById('phish-logs');
    
    if (action === 'click') {
        logs.innerHTML += "<div style='color:red; font-weight:bold;'>> [CRITICAL] User clicked malicious link!</div>";
        logs.innerHTML += "<div>> Credentials Stolen.</div>";
        alert("❌ خطأ! لقد وقعت في الفخ.\nانظر للرابط جيداً (g00gle.com).");
    } else {
        logs.innerHTML += "<div style='color:#00ff41; font-weight:bold;'>> [SUCCESS] User reported the email.</div>";
        logs.innerHTML += "<div>> Threat Neutralized.</div>";
        alert("✅ أحسنت! تصرف أمني صحيح.");
    }
    logs.scrollTop = logs.scrollHeight;
}