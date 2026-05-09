import { db } from "./firebase-config.js";
import { collection, getDocs, query, where, orderBy } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const productList = document.getElementById('product-list');

async function loadProducts(category = "all") {
    productList.innerHTML = '<div class="text-center w-100 py-5"><div class="spinner-border"></div></div>';
    try {
        let q = query(collection(db, "products"), orderBy("createdAt", "desc"));
        if (category !== "all") {
            q = query(collection(db, "products"), where("category", "==", category));
        }

        const querySnapshot = await getDocs(q);
        productList.innerHTML = "";

        if (querySnapshot.empty) {
            productList.innerHTML = '<p class="text-center w-100 py-5">Không có sản phẩm nào.</p>';
            return;
        }

        querySnapshot.forEach((doc) => {
            const product = doc.data();
            const div = document.createElement('div');
            div.className = "col-6 col-md-3 mb-4";
            div.innerHTML = `
                <div class="card h-100 border-0 shadow-sm">
                    <img src="${product.image}" class="card-img-top" style="height:250px; object-fit:cover;">
                    <div class="card-body text-center">
                        <h6 class="fw-bold">${product.name}</h6>
                        <p class="text-danger">${Number(product.price).toLocaleString()}đ</p>
                        <button class="btn btn-dark btn-sm w-100 rounded-pill">Thêm vào giỏ</button>
                    </div>
                </div>`;
            productList.appendChild(div);
        });
    } catch (error) { console.error(error); }
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.replace('btn-dark', 'btn-outline-dark'));
        btn.classList.replace('btn-outline-dark', 'btn-dark');
        loadProducts(btn.getAttribute('data-category'));
    };
});

loadProducts();