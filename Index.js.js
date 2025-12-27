//const fs =requie ('fs');
//const readStream  = fs.createReadStream('./big.txt',{encoding:'utf8',highWaterMark:16*1024});
//readStream.on ('data',(chunk)=>{
  //  console.log('New Chunk Received');
   // console.log(chunk);
//});
  //readStream.on('end',()=>console.log('Finished reading file'));




//const fs = require (fs);
//const source =fs.createReadStream('./source.txt');
//const destination = fs.createWriteStream('./dest.txt');
//source.pipe(destination);
//destination.on('finish',()=>{
  //  console.log('File copied using streams successfully!');
//});





//const fs =require(fs);
//const zlib (= require('zlib');
//const {pipeline}= require('stream');

//const gzip = zlib.createGzip();
//const source =fs.createReadStream('./data.txt');
//const destination = fs.createWriteStream('./data.txt.gz');

//pipeline(source,gzip,destination,(err)=>{
  //  if(err){
    //    console.error('Pipeline failed.',err);
    //}else{
      //  console.log('pipeline succeeded:File compressed');
    //}
//});



//const http = require (http);
//const fs =require(fs);
//const path = require(path);
 //const File_path =path.join(dirname,'users.json');
 //if (!fs.existsSync(File_path)){
   // fs.writeFileSync(File_path,JSON.stringify([]));

 //}
 //const server = http.createserver((req,res)=>{
   // if(req.url==='/user'&& req.method==='post') {

     //   let body='';



       // req.on('data',(chunk)=>{
         //   body += chunk.toString();
        //});
        //req.on('end',()=>{
          //  try{
            //    const newUser=JSON.parse(body);

              //  const fileData =fs.readFileSync(File_path,'utf8');
                //const users = JSON.parse(fileData);

                //const userExists =users.some(u=> u.email===newUser.email);
                //if (userExists){
                  //  res.writeHead(400,{'Content-Type':'application/json'});
                    //return res.end(JSON.stringify({message:"Email already exists."}));
                //}
                //users.push(newUser);
                //fs.writeFileSync(File_path,JSON.stringify(users,null,2));

               // res.writeHead(201,{'Content-type':application/json});
                //res.end(json.stringify({message:"user added successfully."}));

            //}catch (error){
              //  res.writeHead(400,{'Content-type':application/json});
                //res.end(JSON.stringify({message:"Invalid json data"}));
            //}
        //});
    //}else{
      //  res.writeHead(404);
        //res.end("Not Found");
    //}
 //});
   //server.listen(3000,()=>{
    //console.log('server is running on port 3000');
   //});




   // if(req.url.startWith('/user/')&&req.method==='Patch'){
    //const id = req.url.split('/')[2];
    //let body ='';

    //req.on('data',chunk=> body+= chunk.toString());
    //req.on('end',()=>{
      //  const updates =JSON.parse(body);
        //const users =JSON.parse(fs .readFileSync('./users.json','utf8'));
        //const userIndex = users.findIndex(u => u.id==id);

        //if (userIndex!==-1){

          //  users[userIndex]={omar, updates};
            //fs.writeFileSync('./users.JSON',JSON.stringify(omar,null,2));

              //  const filed = Object.keys(updates)[0];   
                //resizeBy.end(JSON.stringify({message:'user $ {field} updated successfully.'}));


        //}else{
          //  res.writeHead(404);
            //res.end(JSON.stringify({message:"User ID not found."})); 
        //}
    //});
   //}
    


   //   if (req .url.startsWith('/user/')&& req.method==='Delete') {
    //const id =req.url.split('/')[2];
    //const users =JSON.parse(fs .readFileSync('./users.json','utf8'));
    //const filteredUsers = users.filter(u=> u.id != id);

    //if (users.length !==filteredUsers.length){
      //  fs.writeFileSync('./users.json',JSON.stringify(filteredUsers,null,2));
        //res .end(JSON.stringify({message:"User deleted successfully."}));
   // }else{
      //  res.writeHead(404);
        //res.end(JSON.stringify({message:"User ID not found"}));
       //}
   //}  





  // if(req.url ==='/user'&&req.method==='GET'){
    //const users =fs.readFileSync('./users.json','utf8');
    //res.writeHead(200,{'Content-Type':'application/json'});
    //res.end(users);
   //}

   















