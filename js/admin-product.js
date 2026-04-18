import { db } from "./firebase-config.js";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const productsBody = document.getElementById("productsBody");
const productForm = document.getElementById("productForm");
const productModal = new bootstrap.Modal(document.getElementById("productModal"));

// Thêm lại hàm này ở đầu file
function getCategoryName(cat) {
    const categories = {
        "shirt": "Áo Nam/Nữ",
        "pants": "Quần",
        "acc": "Phụ kiện",
        "shoes": "Giày dép"
    };
    return categories[cat] || "Chưa phân loại";
}

// Trong hàm renderProducts(), sửa dòng này:
<td>${getCategoryName(p.category)}</td>

// Lấy danh sách sản phẩm từ Firebase
async function renderProducts() {
    productsBody.innerHTML = `<tr><td colspan="6" class="text-center">Đang tải dữ liệu từ Firebase...</td></tr>`;
    
    const querySnapshot = await getDocs(collection(db, "products"));
    productsBody.innerHTML = "";
    
    querySnapshot.forEach((docSnap, index) => {
        const p = docSnap.data();
        const id = docSnap.id;
        productsBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td><img src="${p.image}" alt="${p.name}" width="60" style="border-radius:5px;"></td>
                <td>${p.name}</td>
                <td>${Number(p.price).toLocaleString()}đ</td>
                <td>${p.category}</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="deleteProduct('${id}')">Xóa</button>
                </td>
            </tr>`;
    });
}

// Xử lý Thêm sản phẩm
productForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const productData = {
        name: document.getElementById("productName").value,
        price: Number(document.getElementById("productPrice").value),
        image: document.getElementById("productImage").value,
        category: document.getElementById("productCategory").value,
        createdAt: new Date()
    };

    try {
        await addDoc(collection(db, "products"), productData);
        productForm.reset();
        productModal.hide();
        renderProducts(); // Tải lại danh sách
    } catch (error) {
        alert("Lỗi khi lưu Firebase: " + error.message);
    }
});

// Xử lý Xóa sản phẩm trên Firebase
window.deleteProduct = async (id) => {
    if (confirm("Bạn có chắc muốn xóa sản phẩm này trên hệ thống?")) {
        await deleteDoc(doc(db, "products", id));
        renderProducts();
    }
};

renderProducts();