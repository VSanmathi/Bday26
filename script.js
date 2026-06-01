function nextPage(pageNumber){

  let pages = document.querySelectorAll(".page");

  pages.forEach(page => {
    page.classList.remove("active");
  });

  document
  .getElementById("page" + pageNumber)
  .classList.add("active");

}