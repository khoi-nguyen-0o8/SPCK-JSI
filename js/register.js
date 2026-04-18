import { auth, db, provider } from "./firebase-config.js";
import { 
    signInWithPopup, 
    createUserWithEmailAndPassword, 
    updateProfile 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// --- 1. XỬ LÝ ĐĂNG KÝ BẰNG GOOGLE ---
document.getElementById("google-btn").onclick = async () => {
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            await setDoc(userRef, {
                username: user.displayName,
                email: user.email,
                photoURL: user.photoURL,
                role: "user",
                createdAt: new Date()
            });
        }

        alert("Chào mừng " + user.displayName + " đến với Sky!");
        window.location.href = "../index.html"; 
    } catch (error) {
        console.error("Lỗi Google:", error);
        alert("Không thể đăng nhập bằng Google.");
    }
};

// --- 2. XỬ LÝ ĐĂNG KÝ BẰNG EMAIL & MẬT KHẨU ---
document.getElementById("register-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.querySelector(".inp-username").value.trim();
    const email = document.querySelector(".inp-email").value.trim();
    const password = document.querySelector(".inp-pwd").value;
    const confirmPassword = document.querySelector(".inp-cf-pw").value;

    // Kiểm tra khớp mật khẩu
    if (password !== confirmPassword) {
        alert("Mật khẩu xác nhận không khớp!");
        return;
    }

    try {
        // Tạo tài khoản trên Firebase Auth
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Cập nhật tên hiển thị cho User
        await updateProfile(user, { displayName: name });

        // Lưu thông tin vào Firestore
        await setDoc(doc(db, "users", user.uid), {
            username: name,
            email: email,
            role: "user",
            createdAt: new Date()
        });

        alert("Đăng ký tài khoản thành công!");
        window.location.href = "./login.html";

    } catch (error) {
        console.error("Lỗi Đăng ký:", error);
        if (error.code === 'auth/email-already-in-use') {
            alert("Email này đã được sử dụng!");
        } else {
            alert("Đăng ký thất bại. Vui lòng thử lại!");
        }
    }
});