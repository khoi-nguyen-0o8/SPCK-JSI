import { db } from "./firebase-config.js";
import { collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

async function fetchProductsFromFirebase() {
    const productList = document.getElementById('product-list');
    if (!productList) return;

    try {
        productList.innerHTML = '<div class="text-center">Đang tải sản phẩm...</div>';

        // Lấy dữ liệu từ collection "products" trên Firebase
        const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);

        productList.innerHTML = ""; // Xóa dòng chữ đang tải

        if (querySnapshot.empty) {
            productList.innerHTML = "<p class='text-center'>Chưa có sản phẩm nào từ Admin.</p>";
            return;
        }

        querySnapshot.forEach((doc) => {
            const product = doc.data();
            renderProductItem(product); // Hàm vẽ giao diện bạn đã có
        });

    } catch (error) {
        console.error("Lỗi lấy dữ liệu:", error);
        productList.innerHTML = "<p class='text-center'>Lỗi kết nối dữ liệu.</p>";
    }
}

// Gọi hàm này để chạy
fetchProductsFromFirebase();

function renderProductItem(product) {
    const html = `
        <div class="col-6 col-md-3 mb-4">
            <div class="product-item">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <div class="product-badge"><span class="badge-item">Hàng Mới</span></div>
                    <h3 class="product-name"><a href="#">${product.name}</a></h3>
                    <div class="product-meta">
                        <div class="product-price">${Number(product.price).toLocaleString()}đ</div>
                        <a href="#" class="add-to-cart-icon"><i class="fa-solid fa-cart-plus"></i></a>
                    </div>
                </div>
            </div>
        </div>`;
    productList.innerHTML += html;
}

fetchProductsFromFirebase();