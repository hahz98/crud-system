//get total
//create prodect
//save localstorage
//clear inpute
//read
//count
//delete
//update
//serch
//clean data

let title=document.getElementById('title');
let price=document.getElementById('price');
let taxos=document.getElementById('taxos');
let total_out=document.getElementById('total_out');
let ads=document.getElementById('ads');
let discount=document.getElementById('discount');
let count=document.getElementById('count');
let category=document.getElementById('category');
let button_create=document.getElementById('button_create');

let mode='create';
let temp;

//get total
function getTotal(){
    if(price.value!=''){
        let result=(+ +price.value + +taxos.value + +ads.value)
        -  +discount.value;
        total_out.innerHTML=result
        total_out.style.backgroundColor='#040';
           

    }
    else{
                total_out.style.backgroundColor='#703535';


    }

}

//create prodect
let datapro;
 if(localStorage.product != null){
     datapro=JSON.parse(localStorage.product);
 }
  else{     
      datapro=[];
  }

button_create.onclick=function(){
    let newpro={
        title:title.value.toLowerCase(),
        price:price.value,
        taxos:taxos.value,
        ads:ads.value,
        discount:discount.value,
        total:total_out.innerHTML,
        count:count.value,
        category:category.value.toLowerCase() 

        }
        if(mode ==='create'){
            if(newpro.count>1){
            for(let i=0;i<newpro.count;i++){
                datapro.push(newpro)
                
            }
        }
        else{
            datapro.push(newpro)
        }

        }else{
            datapro[temp]=newpro;
            mode='create'
            button_create.innerHTML='create'
            count.style.display='block'
        }
        
    
    localStorage.setItem('product', JSON.stringify(datapro))
    clearinput()
    showdata()
   

}
//***************** clear input *********************** */
function clearinput(){
    title.value='';
    price.value='';
    taxos.value=''
    count.value=''
    ads.value=''
    discount.value=''
    category.value=''
    total_out.innerHTML='' //لأن قيمة نصية وليس حقل ادخال
} 

//*************************show data*********************/
function showdata(){
    let table=''
    for(let i=0; i < datapro.length;i++){
    table +=`
        <tr>
                         <td >${i}</td>
                        <td>${datapro[i].title}</td>
                        <td>${datapro[i].price}</td>
                        <td>${datapro[i].taxos}</td>
                        <td>${datapro[i].ads}</td>
                        <td>${datapro[i].discount}</td>
                        <td>${datapro[i].total}</td>
                        <td>${datapro[i].category}</td>
                        <td><button onclick="updateData(${i})">Update</button></td>
                        <td><button onclick="Deletedata(${i})">Delet</button></td>
                        
                    </tr>
    
    `
    }
        document.getElementById('Table').innerHTML=table;
        let btnDelet=document.getElementById('deleteAll');
        if(datapro.length>0){
            btnDelet.innerHTML=`
                    <button type="submit" onclick="deletAll()"  class="button" >Delete All ${datapro.length}</button>
`

        }else{
            btnDelet.innerHTML=''
        }
     

        getTotal()
}
showdata()

//*************delete product*********** */
function Deletedata(i){
    datapro.splice(i,1);
    localStorage.product=JSON.stringify(datapro);
    showdata()

}
//*******clear all******** */
function deletAll(){
    localStorage.clear()
    datapro.splice(0)

    showdata()
}

//********Update Data*********** */
function updateData(i){
    title.value=datapro[i].title
    price.value=datapro[i].price
    taxos.value=datapro[i].taxos
    ads.value=datapro[i].ads
    discount.value=datapro[i].discount
    getTotal()
    count.style.display='none'
    button_create.innerHTML='Ubdate'
    mode='update'
    temp=i
    scroll({
        top:0,
        behavior:"smooth"
    })
}

//*************serch******************* */
let serchmode='title';
function getserchmode(id){
    let serch=document.getElementById('serch')
    if(id==='serchbytitle'){
        serchmode='title';
        serch.placeholder='serch by title'

    }else{
        serchmode='category'
        serch.placeholder=`serch by${serchmode}` 

    }
serch.focus()
serch.value=''
showdata()
}

function serchData(value){
    let table='';
    if(serchmode==='title'){
        for(let i=0;i<datapro.length;i++){
            if(datapro[i].title.includes(value.toLowerCase())){
                table +=`
                    <tr>
                         <td >${i}</td>
                        <td>${datapro[i].title}</td>
                        <td>${datapro[i].price}</td>
                        <td>${datapro[i].taxos}</td>
                        <td>${datapro[i].ads}</td>
                        <td>${datapro[i].discount}</td>
                        <td>${datapro[i].total}</td>
                        <td>${datapro[i].category}</td>
                        <td><button onclick="updateData(${i})">Update</button></td>
                        <td><button onclick="Deletedata(${i})">Delet</button></td>
                        
                    </tr>
    
    `

            }
        }




    }else{


        for(let i=0;i<datapro.length;i++){
            if(datapro[i].category.includes(value.toLowerCase())){
                table +=`
                    <tr>
                         <td >${i}</td>
                        <td>${datapro[i].title}</td>
                        <td>${datapro[i].price}</td>
                        <td>${datapro[i].taxos}</td>
                        <td>${datapro[i].ads}</td>
                        <td>${datapro[i].discount}</td>
                        <td>${datapro[i].total}</td>
                        <td>${datapro[i].category}</td>
                        <td><button onclick="updateData(${i})">Update</button></td>
                        <td><button onclick="Deletedata(${i})">Delet</button></td>
                        
                    </tr>
    
    `

            }
        }


    }
            document.getElementById('Table').innerHTML=table;


}





