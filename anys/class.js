"use strct";
async function thedata(){
    try{
        const data=await fetch(' https://api.escuelajs.co/api/v1/products');
        const manu=await data.json();
        console.log(manu);


    const products = document.getElementById('user');

    manu.map(item => {
    products.innerHTML +=`
        <p><img class="mb-8 rounded-t-lg"  referrerpolicy="no-referrer" onerror="this.onerror=null; this.src='${item.images[0]}';" src="${item.images[0]}" />
</p>
    `;
});
    } catch(error){
    console.error('error', error);
}
}
thedata();
