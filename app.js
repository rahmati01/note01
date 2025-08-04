var inp = document.querySelector(`form input`);
var list = document.querySelector(`ul`);

document.forms[0].addEventListener(`submit`, addItem);
list.addEventListener(`click`, closeItem);

function addItem(e) {
  e.preventDefault();
  if (inp.value != ``) {
    list.innerHTML += `<li>

          <i class="bx bxs-x-circle bx-flip-horizontal" style="color: #fa0924" ></i>
           ${inp.value}
        </li>`;
  }
  inp.value = "";
}

function closeItem(e) {
  if (e.target.nodeName == `I`) {
    e.target.parentElement.remove();
  }

  console.log(e.target);
}
