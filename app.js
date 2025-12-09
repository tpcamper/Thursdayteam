const people = ["小明","小美","阿強","阿華"];
const list = document.getElementById("list");
const msg = document.getElementById("msg");

people.forEach(name=>{
  const div=document.createElement("div");
  div.className="person";
  div.innerHTML = `<span>${name}</span>
                   <span class="status" id="s_${name}"></span>
                   <button onclick="mark('${name}')">出席</button>`;
  list.appendChild(div);
});

function mark(name){
  document.getElementById("s_"+name).innerText="✔";
}

document.getElementById("saveBtn").onclick=()=>{
  msg.innerText="儲存完成 ✔";
};
