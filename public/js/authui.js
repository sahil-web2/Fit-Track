export async function checkAuth() {

    try{
        const res = await fetch("/api/auth/me")
        if(!res.ok){
            console.warn('Unexpected response',res.status)
            return false
        }
        const user = await res.json()
        if(!user.isLoggedIn){
            return false
        }
        
        return user.name
    }
    catch(err){
        console.error("Auth Check failed" , err.message)
        return false
    }
    
}
export function renderName(name){
    const user = name ? name : "Guest"
    document.getElementById('greeting').textContent = `Welcome ${user}`
}

export function showHideMenuItems(name) {
  const isLoggedIn = Boolean(name)
  const loginEl = document.getElementById("login");
  const logoutEl = document.getElementById("logout-btn");

  if (loginEl) loginEl.style.display = isLoggedIn ? "none" : "inline";
  if (logoutEl) logoutEl.style.display = isLoggedIn ? "inline" : "none";

}