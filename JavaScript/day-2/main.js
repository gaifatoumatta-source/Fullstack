let sections = document.querySelectorAll(".section")
let buttons = document.querySelectorAll(".nav button")
let closeBtns = document.querySelectorAll(".close-btn")

function closeSection() {
  sections.forEach(function (section) {
    section.classList.remove("active")
  })
}

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    let id = button.getAttribute("data-id")

    closeSection()

    let targetSection = document.getElementById(id)
    targetSection.classList.add("active")
  })
})

closeBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    closeSection()
  })
})