console.log('hello');
let data = {};
let idpass = {
  subhash: 'subhash8729',
  naresh: 'naresh'
};

let subm = document.querySelector("button");
subm.addEventListener("click", () => {
  let u = document.getElementById("username").value;
  let p = document.getElementById("password").value;

  if (u !== "" && p !== "") {
    data[u] = p;
    console.log(data);
    if (idpass[u] === p) {
      console.log("yes");
    }
  }

  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
});
subm.addEventListener("click", ()=>{
window.location.href = "image.html";
})