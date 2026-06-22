
const ADMIN_PASSWORD='12345678';
const p=prompt('Admin Password');
if(p!==ADMIN_PASSWORD){
 document.body.innerHTML='<h1>Access Denied</h1>';
 throw new Error('Denied');
}
