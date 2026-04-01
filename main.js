function login(){
let username = document.getElementById("user").value;
let password = document.getElementById("pass").value;

if(username === "admin" && password === "1234"){
    document.getElementById("login").style.display="none";
    document.getElementById("home").style.display="block";
    document.getElementById("error").innerText="";
}else{
    document.getElementById("error").innerText="بيانات خاطئة ❌";
}
}
// تفعيل زر Enter
document.getElementById('username').addEventListener('keypress', e=>{if(e.key==='Enter') login();});
document.getElementById('password').addEventListener('keypress', e=>{if(e.key==='Enter') login();});
document.getElementById('loginBtn').addEventListener('click', login);

// عرض الأقسام
function showSection(id){
  document.querySelectorAll('.section').forEach(sec=>sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Modals
const modalContainer = document.getElementById('modalContainer');

const modalsContent = {
  newRequestModal: `<div class="modal" id="newRequestModal">
    <div class="modal-content">
      <span class="closeModal" onclick="closeModal('newRequestModal')">&times;</span>
      <h3>طلب جديد - الاستثمار الذكي</h3>
      <form>
        <input type="text" placeholder="الاسم الكامل">
        <input type="email" placeholder="البريد الإلكتروني">
        <select><option>نوع الطلب</option><option>تعدين</option><option>استثمار</option></select>
        <input type="file">
        <button type="button" onclick="alert('تم إرسال الطلب!')">إرسال</button>
      </form>
    </div>
  </div>`,
  licenseModal: `<div class="modal" id="licenseModal">
    <div class="modal-content">
      <span class="closeModal" onclick="closeModal('licenseModal')">&times;</span>
      <h3>إصدار رخصة تعدين</h3>
      <form>
        <input type="text" placeholder="اسم المستثمر">
        <input type="text" placeholder="نوع الرخصة">
        <input type="date">
        <button type="button" onclick="alert('تم إصدار الرخصة!')">تأكيد</button>
      </form>
    </div>
  </div>`,
  renewModal: `<div class="modal" id="renewModal">
    <div class="modal-content">
      <span class="closeModal" onclick="closeModal('renewModal')">&times;</span>
      <h3>تجديد الرخصة</h3>
      <form>
        <input type="text" placeholder="رقم الرخصة القديمة">
        <input type="number" placeholder="الدفع">
        <button type="button" onclick="alert('تم التجديد!')">تأكيد وتجديد</button>
      </form>
    </div>
  </div>`,
  trackingModal: `<div class="modal" id="trackingModal">
    <div class="modal-content">
      <span class="closeModal" onclick="closeModal('trackingModal')">&times;</span>
      <h3>تتبع المعاملات</h3>
      <table>
        <tr><th>رقم المعاملة</th><th>الحالة</th><th>تاريخ</th></tr>
        <tr><td>001</td><td>مكتمل</td><td>2026-03-31</td></tr>
        <tr><td>002</td><td>قيد الانتظار</td><td>2026-03-31</td></tr>
      </table>
    </div>
  </div>`,
  cardModal: `<div class="modal" id="cardModal">
    <div class="modal-content">
      <span class="closeModal" onclick="closeModal('cardModal')">&times;</span>
      <h3>بطاقة مستثمر</h3>
      <p>اسم: محمد علي</p>
      <p>رقم بطاقة: 12345</p>
      <button type="button" onclick="alert('تم تحميل PDF!')">تحميل PDF</button>
    </div>
  </div>`,
  prevRequestsModal: `<div class="modal" id="prevRequestsModal">
    <div class="modal-content">
      <span class="closeModal" onclick="closeModal('prevRequestsModal')">&times;</span>
      <h3>الطلبات السابقة</h3>
      <table>
        <tr><th>الطلب</th><th>التاريخ</th><th>الحالة</th></tr>
        <tr><td>تعدين</td><td>2026-01-01</td><td>مكتمل</td></tr>
        <tr><td>استثمار</td><td>2026-02-15</td><td>قيد المعالجة</td></tr>
      </table>
    </div>
  </div>`,
  inquiryLicense: `<div class="modal" id="inquiryLicense">
    <div class="modal-content">
      <span class="closeModal" onclick="closeModal('inquiryLicense')">&times;</span>
      <h3>استعلام عن رخصة</h3>
      <input type="text" placeholder="رقم الرخصة">
      <button onclick="alert('تم العثور على الرخصة!')">بحث</button>
    </div>
  </div>`,
  inquiryPayment: `<div class="modal" id="inquiryPayment">
    <div class="modal-content">
      <span class="closeModal" onclick="closeModal('inquiryPayment')">&times;</span>
      <h3>استعلام عن دفع رسوم</h3>
      <input type="text" placeholder="رقم الدفع">
      <button onclick="alert('تم العثور على الدفع!')">بحث</button>
    </div>
  </div>`,
  inquiryStatus: `<div class="modal" id="inquiryStatus">
    <div class="modal-content">
      <span class="closeModal" onclick="closeModal('inquiryStatus')">&times;</span>
      <h3>استعلام عن حالة الطلبات</h3>
      <input type="text" placeholder="رقم الطلب">
      <button onclick="alert('تم العثور على حالة الطلب!')">بحث</button>
    </div>
  </div>`,
  contactModal: `<div class="modal" id="contactModal">
    <div class="modal-content">
      <span class="closeModal" onclick="closeModal('contactModal')">&times;</span>
      <h3>تواصل معنا</h3>
      <input type="text" placeholder="الاسم">
      <input type="email" placeholder="البريد الإلكتروني">
      <textarea placeholder="رسالتك هنا"></textarea>
      <button onclick="alert('تم إرسال الرسالة!')">إرسال</button>
    </div>
  </div>`
};

// إنشاء Modals في الصفحة
for(let key in modalsContent){
  modalContainer.innerHTML += modalsContent[key];
}

// فتح Modals عند الضغط على الأزرار
document.querySelectorAll('.extraBtn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const modalId = btn.getAttribute('data-modal');
    document.getElementById(modalId).style.display='flex';
  });
});

// إغلاق Modals
function closeModal(id){
  document.getElementById(id).style.display='none';
}

// الدردشة المباشرة
const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');

chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', e=>{if(e.key==='Enter') sendMessage();});

function sendMessage(){
  const msg = chatInput.value.trim();
  if(msg==='') return;
  const p = document.createElement('p');
  p.textContent = `أنت: ${msg}`;
  chatBox.appendChild(p);
  chatBox.scrollTop = chatBox.scrollHeight;
  chatInput.value='';
  // رد تلقائي
  const reply = document.createElement('p');
  reply.textContent = `المنصة: شكراً على رسالتك! 🔥`;
  chatBox.appendChild(reply);
  chatBox.scrollTop = chatBox.scrollHeight;
}