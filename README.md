# PharmaStock

## Dorixonalar tarmog‘i uchun dori vositalari qoldig‘ini kuzatish tizimi

**PharmaStock** — dorixonalardagi dori vositalari va filiallar faoliyatini boshqarish uchun ishlab chiqilgan veb-ilova.

### Loyihaning maqsadi

Dorixonalardagi dori vositalari qoldig‘ini nazorat qilish, mahsulotlarni boshqarish va kam qolgan dorilarni o‘z vaqtida aniqlash jarayonlarini avtomatlashtirish.

### Asosiy imkoniyatlar

- Dori vositalarini qo‘shish.
- Dori vositalari ma’lumotlarini tahrirlash.
- Dori vositalarini o‘chirish.
- Dori vositalari qoldig‘ini kuzatish.
- Kam qolgan dorilarni aniqlash.
- Dorixona filiallarini qo‘shish.
- Filiallar ma’lumotlarini tahrirlash va o‘chirish.
- Umumiy statistik ma’lumotlarni ko‘rish.

### Foydalanilgan texnologiyalar

- **Python** — dasturlash tili.
- **Flask** — veb-freymvork.
- **SQLite** — ma’lumotlar bazasi.
- **HTML** — sahifa tuzilishi.
- **CSS** — sahifa dizayni.
- **JavaScript** — interaktiv imkoniyatlar.
- **Git va GitHub** — versiyalarni boshqarish.

### Loyiha tuzilishi

```text
PharmaStock/
├── app.py
├── pharmastock.db
├── models/
│   ├── database.py
│   ├── medicine_model.py
│   └── branch_model.py
├── controllers/
│   ├── medicine_controller.py
│   └── branch_controller.py
├── views/
│   ├── templates/
│   │   └── index.html
│   └── static/
│       ├── css/
│       │   └── style.css
│       └── js/
│           └── script.js
├── .gitignore
└── README.md
```

### Loyihani ishga tushirish

1. Loyihani kompyuterga yuklab oling.
2. Loyiha papkasini oching.
3. Virtual muhit yarating:

```bash
python -m venv venv
```

4. Virtual muhitni faollashtiring:

```bash
venv\Scripts\activate
```

5. Flask kutubxonasini o‘rnating:

```bash
pip install flask
```

6. Dasturni ishga tushiring:

```bash
python app.py
```

7. Brauzerda quyidagi manzilni oching:

```text
http://127.0.0.1:5000
```

### Loyihani boshqarish

Loyihani ishlab chiqish jarayonida vazifalarni rejalashtirish va kuzatish uchun Kanban usulidan foydalaniladi. GitHub Projects orqali vazifalar holati boshqariladi.

### Muallif

**Abdumalik9830**

