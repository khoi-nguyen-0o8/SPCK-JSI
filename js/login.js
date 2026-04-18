import { auth, db } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

document.getElementById("login-form").addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.querySelector(".inp-email").value.trim();
    const password = document.querySelector(".inp-pwd").value;

    try {
        // 1. Đăng nhập với Firebase Auth
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // 2. Lấy thông tin Role từ Firestore để biết là Admin hay User
        const userDoc = await getDoc(doc(db, "users", user.uid));
        
        if (userDoc.exists()) {
            const userData = userDoc.data();
            if (userData.role === "admin") {
                alert("Chào Admin!");
                window.location.href = "../admin-product.html";
            } else {
                alert("Đăng nhập thành công!");
                window.location.href = "../index.html";
            }
        }
    } catch (error) {
        alert("Sai email hoặc mật khẩu!");
    }
});