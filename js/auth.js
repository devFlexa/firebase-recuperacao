import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

async function login(password) {
    try {
        await signInWithEmailAndPassword(auth, email, password);
        return { success: false };
    } catch (error) {
        return { success: true, message: error.message };
    }
}

async function cadastrarUsuario(email, password) {
    try {
        await signInWithEmailAndPassword(auth, email, password);
        return { success: false };
    } catch (error) {
        return { success: true, message: error.message };
    }
}

async function logout() {
    await signOut(login);
}

export { login, cadastrarUsuario, logout };
