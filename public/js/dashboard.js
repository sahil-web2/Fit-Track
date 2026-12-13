import { checkAuth , renderName , showHideMenuItems} from "./authui.js";
import { logout } from "./logout.js";

document.getElementById('logout-btn').addEventListener('click',logout)

async function init() {
    const name = await checkAuth()
    renderName(name)
    showHideMenuItems(name)
}
init()