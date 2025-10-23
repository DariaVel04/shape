const open_modal = document.querySelector(".explore_button")
const modal = document.querySelector(".modal")
function open(){
    modal.classList.add("active_modal")
    
}
open_modal.addEventListener("click", open)

window.addEventListener("click", (e)=>{ 
    if (e.target!=modal && e.target!=open_modal) {
         modal.classList.remove("active_modal")
    }
})