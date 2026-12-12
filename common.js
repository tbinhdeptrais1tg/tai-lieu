import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getFirestore,doc,getDoc,setDoc,collection,query,where,onSnapshot,addDoc,updateDoc,deleteDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {firebaseConfig} from "./firebase-config.js";
export const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);
export {signOut,collection,query,where,onSnapshot,addDoc,updateDoc,deleteDoc,doc,serverTimestamp};
export const $=id=>document.getElementById(id);
export function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
// Danh mục khoa và ngành: sửa tại đây nếu trường thay đổi
export const CATALOG={
"Khoa Ngoại ngữ":["Tiếng Anh","Tiếng Trung Quốc","Tiếng Hàn Quốc"],
"Khoa Khách sạn du lịch":["Quản trị khách sạn","Quản trị dịch vụ du lịch và lữ hành","Hướng dẫn du lịch","Quản trị nhà hàng và dịch vụ ăn uống"],
"Khoa Công nghệ chế biến":["Kỹ thuật chế biến món ăn"],
"Khoa Tài chính kế toán":["Kế toán"],
"Khoa Kinh doanh thương mại":["Kinh doanh thương mại","Quản trị kinh doanh","Thương mại điện tử","Truyền thông đa phương tiện","Công nghệ thông tin","Công nghệ kỹ thuật điện, điện tử"],
"Khoa Khoa học cơ bản":["Các môn chung"],
"Bộ môn GDTC, QP-AN":["Các môn chung"]};
export const byNew=(a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0);
export const login=(e,p)=>signInWithEmailAndPassword(auth,e,p);
export async function register(e,p){const c=await createUserWithEmailAndPassword(auth,e,p);await setDoc(doc(db,"users",c.user.uid),{role:"user",email:e})}
export async function isAdmin(u){const s=await getDoc(doc(db,"users",u.uid));return s.exists()&&s.data().role==="admin"}
export function authBox(box,cb){
 onAuthStateChanged(auth,u=>{
  box.innerHTML="";
  if(u){const p=el("p","mute",u.email+" ");const b=el("button","ghost","Đăng xuất");b.onclick=()=>signOut(auth);p.append(b);box.append(p)}
  else{
   const f=el("form");
   f.innerHTML='<label>Email<input type="email" id="e" required></label><label>Mật khẩu (ít nhất 6 ký tự)<input type="password" id="p" required minlength="6"></label><div class="acts"><button type="submit">Đăng nhập</button><button type="button" class="ghost" id="r">Tạo tài khoản</button></div><div id="m" class="mute"></div>';
   const go=async fn=>{try{await fn(f.querySelector("#e").value,f.querySelector("#p").value)}catch(e){f.querySelector("#m").textContent="Không thành công: "+e.code}};
   f.onsubmit=e=>{e.preventDefault();go(login)};f.querySelector("#r").onclick=()=>go(register);box.append(f)}
  cb(u)})}
export function card(x,btns=[]){
 const c=el("div","item");
 c.append(el("span","tag",[x.faculty,x.major,x.subject].filter(Boolean).join(" › ")),el("h3",null,x.title));
 if(x.desc)c.append(el("div",null,x.desc));
 c.append(el("div","mute","Gửi bởi "+(x.by||"ẩn danh")));
 const a=el("div","acts");
 if(/^https:\/\//.test(x.link||"")){const l=el("a",null,"Mở tài liệu");l.href=x.link;l.target="_blank";l.rel="noopener noreferrer";a.append(l)}
 btns.forEach(([t,cls,fn])=>{const b=el("button",cls,t);b.onclick=fn;a.append(b)});
 c.append(a);return c}
