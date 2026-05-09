import { db } from "./firebase-config.js"; 
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, orderBy, query, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const productForm = document.getElementById("productForm");
const productsBody = document.getElementById("productsBody");
const productIdInput = document.getElementById("productId");

async function renderProducts() {
    try {
        const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        productsBody.innerHTML = "";
        let stt = 1;
        querySnapshot.forEach((docData) => {
            const p = docData.data();
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${stt++}</td>
                <td><img src="${p.image}" class="product-img" style="width:50px;height:50px;object-fit:cover;"></td>
                <td><span class="fw-bold">${p.name}</span></td>
                <td><span class="text-danger fw-bold">${Number(p.price).toLocaleString()}đ</span></td>
                <td>${p.category}</td>
                <td>
                    <button class="btn btn-sm btn-primary me-1" onclick="prepareEdit('${docData.id}', '${p.name}', ${p.price}, '${p.category}')">Sửa</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteProduct('${docData.id}')">Xóa</button>
                </td>`;
            productsBody.appendChild(tr);
        });
    } catch (error) { console.error(error); }
}

productForm.onsubmit = async (e) => {
    e.preventDefault();
    const btnSave = document.getElementById("btnSave");
    const id = productIdInput.value;
    const file = document.getElementById("productImage").files[0];
    btnSave.disabled = true;
    try {
        let imageUrl = "";
        if (file) { imageUrl = await uploadToCloudinary(file); }
        const productData = {
            name: document.getElementById("productName").value,
            price: Number(document.getElementById("productPrice").value),
            category: document.getElementById("productCategory").value,
            updatedAt: serverTimestamp()
        };
        if (id) {
            if (imageUrl) productData.image = imageUrl;
            await updateDoc(doc(db, "products", id), productData);
        } else {
            productData.image = imageUrl;
            productData.createdAt = serverTimestamp();
            await addDoc(collection(db, "products"), productData);
        }
        bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
        productForm.reset();
        renderProducts();
    } catch (error) { alert(error.message); }
    finally { btnSave.disabled = false; }
};

async function uploadToCloudinary(file) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "nguyen");
    const res = await fetch("https://api.cloudinary.com/v1_1/dllpwyyrp/image/upload", { method: "POST", body: formData });
    const data = await res.json();
    return data.secure_url;
}

window.prepareEdit = (id, name, price, category) => {
    productIdInput.value = id;
    document.getElementById("productName").value = name;
    document.getElementById("productPrice").value = price;
    document.getElementById("productCategory").value = category;
    new bootstrap.Modal(document.getElementById('productModal')).show();
};

window.deleteProduct = async (id) => {
    if (confirm("Xóa sản phẩm này?")) {
        await deleteDoc(doc(db, "products", id));
        renderProducts();
    }
};
renderProducts();