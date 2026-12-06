
const medicineForm = document.getElementById("medicineForm");
const medicineList = document.getElementById("medicineList");

const branchForm = document.getElementById("branchForm");
const branchList = document.getElementById("branchList");

const LOW_STOCK_LIMIT = 10;


// ===============================
// DORILARNI YUKLASH
// ===============================

async function loadMedicines() {
    try {
        const response = await fetch("/api/medicines");
        const medicines = await response.json();

        medicineList.innerHTML = "";

        let totalQuantity = 0;
        let lowStockCount = 0;

        medicines.forEach(medicine => {
            totalQuantity += Number(medicine.quantity);

            const isLowStock =
                Number(medicine.quantity) < LOW_STOCK_LIMIT;

            if (isLowStock) {
                lowStockCount++;
            }

            const row = document.createElement("tr");

            if (isLowStock) {
                row.classList.add("low-stock");
            }

            row.innerHTML = `
                <td>${medicine.id}</td>
                <td>${medicine.name}</td>
                <td>${medicine.category || ""}</td>
                <td>${medicine.quantity}</td>
                <td>${medicine.price}</td>
                <td>${medicine.expiry_date || ""}</td>
                <td>${medicine.branch || ""}</td>
                <td>
                    ${isLowStock
                        ? '<span class="status-low">Kam qoldi!</span>'
                        : '<span class="status-normal">Yetarli</span>'}
                </td>
                <td>
                    <button onclick="editMedicine(${medicine.id})">
                        Tahrirlash
                    </button>
                    <button onclick="deleteMedicine(${medicine.id})">
                        O‘chirish
                    </button>
                </td>
            `;

            medicineList.appendChild(row);
        });

        document.getElementById("totalMedicines").textContent =
            medicines.length;

        document.getElementById("lowStockMedicines").textContent =
            lowStockCount;

        document.getElementById("totalQuantity").textContent =
            totalQuantity;

    } catch (error) {
        console.error("Dori yuklashda xatolik:", error);
    }
}


// ===============================
// DORI QO‘SHISH VA TAHRIRLASH
// ===============================

medicineForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("medicineId").value;

    const medicine = {
        name: document.getElementById("name").value,
        category: document.getElementById("category").value,
        quantity: Number(document.getElementById("quantity").value),
        price: Number(document.getElementById("price").value),
        expiry_date: document.getElementById("expiry_date").value,
        branch: document.getElementById("branch").value
    };

    const response = await fetch(
        id ? `/api/medicines/${id}` : "/api/medicines",
        {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(medicine)
        }
    );

    const result = await response.json();

    alert(result.message || result.error);

    if (response.ok) {
        medicineForm.reset();
        cancelEdit();
        loadMedicines();
    }
});

async function editMedicine(id) {
    const response = await fetch("/api/medicines");
    const medicines = await response.json();

    const medicine = medicines.find(item => item.id === id);

    if (!medicine) {
        alert("Dori topilmadi!");
        return;
    }

    document.getElementById("medicineId").value = medicine.id;
    document.getElementById("name").value = medicine.name;
    document.getElementById("category").value = medicine.category || "";
    document.getElementById("quantity").value = medicine.quantity;
    document.getElementById("price").value = medicine.price;
    document.getElementById("expiry_date").value =
        medicine.expiry_date || "";
    document.getElementById("branch").value = medicine.branch || "";

    document.getElementById("formTitle").textContent =
        "Dori ma'lumotlarini tahrirlash";

    document.getElementById("submitButton").textContent = "Saqlash";
    document.getElementById("cancelButton").style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function cancelEdit() {
    medicineForm.reset();

    document.getElementById("medicineId").value = "";
    document.getElementById("formTitle").textContent =
        "Yangi dori qo‘shish";

    document.getElementById("submitButton").textContent =
        "Dori qo‘shish";

    document.getElementById("cancelButton").style.display = "none";
}

async function deleteMedicine(id) {
    if (!confirm("Dorining o‘chirilishini tasdiqlaysizmi?")) {
        return;
    }

    const response = await fetch(`/api/medicines/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    alert(result.message || result.error);

    if (response.ok) {
        loadMedicines();
    }
}


// ===============================
// FILIALLARNI YUKLASH
// ===============================

async function loadBranches() {
    try {
        const response = await fetch("/api/branches");
        const branches = await response.json();

        branchList.innerHTML = "";

        branches.forEach(branch => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${branch.id}</td>
                <td>${branch.name}</td>
                <td>${branch.address || ""}</td>
                <td>${branch.phone || ""}</td>
                <td>
                    <button onclick="editBranch(${branch.id})">
                        Tahrirlash
                    </button>
                    <button onclick="deleteBranch(${branch.id})">
                        O‘chirish
                    </button>
                </td>
            `;

            branchList.appendChild(row);
        });

    } catch (error) {
        console.error("Filiallarni yuklashda xatolik:", error);
    }
}


// ===============================
// FILIAL QO‘SHISH VA TAHRIRLASH
// ===============================

branchForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("branchId").value;

    const branch = {
        name: document.getElementById("branchName").value,
        address: document.getElementById("branchAddress").value,
        phone: document.getElementById("branchPhone").value
    };

    const response = await fetch(
        id ? `/api/branches/${id}` : "/api/branches",
        {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(branch)
        }
    );

    const result = await response.json();

    alert(result.message || result.error);

    if (response.ok) {
        branchForm.reset();
        cancelBranchEdit();
        loadBranches();
    }
});

async function editBranch(id) {
    const response = await fetch("/api/branches");
    const branches = await response.json();

    const branch = branches.find(item => item.id === id);

    if (!branch) {
        alert("Filial topilmadi!");
        return;
    }

    document.getElementById("branchId").value = branch.id;
    document.getElementById("branchName").value = branch.name;
    document.getElementById("branchAddress").value =
        branch.address || "";
    document.getElementById("branchPhone").value =
        branch.phone || "";

    document.getElementById("branchFormTitle").textContent =
        "Filial ma'lumotlarini tahrirlash";

    document.getElementById("branchSubmitButton").textContent =
        "Saqlash";

    document.getElementById("branchCancelButton").style.display =
        "inline-block";

    document.getElementById("branchForm").scrollIntoView({
        behavior: "smooth"
    });
}

function cancelBranchEdit() {
    branchForm.reset();

    document.getElementById("branchId").value = "";

    document.getElementById("branchFormTitle").textContent =
        "Yangi filial qo‘shish";

    document.getElementById("branchSubmitButton").textContent =
        "Filial qo‘shish";

    document.getElementById("branchCancelButton").style.display =
        "none";
}


// ===============================
// FILIALNI O‘CHIRISH
// ===============================

async function deleteBranch(id) {
    if (!confirm("Filialni o‘chirishni tasdiqlaysizmi?")) {
        return;
    }

    const response = await fetch(`/api/branches/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    alert(result.message || result.error);

    if (response.ok) {
        loadBranches();
    }
}


// ===============================
// DASturni ISHGA TUSHIRISH
// ===============================

loadMedicines();
loadBranches();
