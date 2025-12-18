 let myForm = document.forms.toDoForm;
 let list = document.querySelector('.list');
 let btn = document.querySelector('.clear');
 let arr = [];

 document.addEventListener('DOMContentLoaded', function() {

     let json = localStorage.getItem('list');
     if (json) {
         let newArr = JSON.parse(json);
         console.log(newArr);

         for (const item of newArr) {
             drawItem(item);
         }
     }

 })

 myForm.addEventListener('submit', function() {
     event.preventDefault();
     let text = myForm.title.value;
     if (text.trim()) {
         let item = {
             title: text,
             id: Date.now(),
             done: false
         }
         drawItem(item);
         localStorage.setItem("list", JSON.stringify(arr));
     }
     myForm.reset();
 })

 function drawItem(item) {
     let li = document.createElement('li');
     li.dataset.id = item.id
     li.className = 'list-group-item item';
    if (item.done) {
    li.classList.add('done');
    }   
     li.innerHTML = `<span>${item.title}</span> 
                        <div>
                             <i class="removeBtn">❌</i> 
                             <i class="isDone">✔</i>
                        </div>`;
     list.append(li);

     arr.push(item);
 }

 btn.addEventListener('click', function() {
     list.innerHTML = '';
     localStorage.clear();
 })


 list.addEventListener('click', function() {
     if (event.target.classList.contains('removeBtn')) {
         let id = event.target.parentElement.parentElement.dataset.id;
         console.log(id);
         arr = arr.filter(x => x.id != id);
         localStorage.setItem("list", JSON.stringify(arr));
         event.target.parentElement.parentElement.remove();
     } else if (event.target.classList.contains('isDone')) {
        let li = event.target.closest('.item');
        let id = li.dataset.id;
        let item = arr.find(x => x.id == id);
        if (item) {
            li.classList.toggle('done');
            item.done = li.classList.contains('done');
            localStorage.setItem("list", JSON.stringify(arr));
        }
    }
});