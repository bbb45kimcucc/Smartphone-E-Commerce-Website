export default function authHeader() {
  const user = JSON.parse(localStorage.getItem("user"));
  console.log("📦 authHeader() -> user:", user);

  if (user && user.token) {
    console.log("🔐 Header gửi đi:", "Bearer " + user.token);
    return { Authorization: "Bearer " + user.token };
  } else {
    console.log("❌ Không có token -> gửi request không có Authorization");
    return {};
  }
}
