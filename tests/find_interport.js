const fs = require('fs')
const path = require('path')
const dir_name = path.resolve(__dirname,'../src/api')
const dir_compare = path.resolve(__dirname,'../src/store')
const api_file_arr =[] //所有的api文件
const api_arr =[] //所有的api接口
const all_api =[] //所有的存在api接口
const no_api =[] //所有的存在api接口
//获取所有的文件名
function getApiFileName(_dir_name){
  fs.readdir(_dir_name,function(err,files){
    //files是个文件名的数组，并不是文件的数组，表示./album这个文件夹中的所有东西
    //包括文件、文件夹
    for(var i = 0 ; i < files.length ;i++){
        var thefilename = files[i];
        let file = path.resolve(_dir_name,thefilename)
            //如果他是一个文件夹，那么输出它：
            if(isFile(file)){
              getApiFileName(file);
            }else{
              //否则遍历里面所有api
              api_file_arr.push(thefilename);
              
               getApi(file)
              // duibi(file)
            }
       
    }
  });
 
}
//判断是否是
function isFile(path){  
  var stat = fs.lstatSync(path);
  return stat.isDirectory();
   
}  
function getApi(_file){
  fs.readFile(_file,'utf-8',function(err,data){
    if(err){
      response.setHeader('Content-type','text/plain;charset=utf-8');
      response.end("读取失败");
    }else{
      
      // let reg = /(?:function)(\s\w+)\(/gim;    //获取方法名
       let reg = /v1\/(.+)['|"]/gim;   //获取url
        var reg_data=[]
        while(reg_data = reg.exec(data)){
          console.log(reg_data)
          if(reg_data&&reg_data[1]){
         
            api_arr.push(reg_data[1])
          }
        }
      
      console.log(api_arr);
    }
  });
}
getApiFileName(dir_name)




function duibi(_file){
    fs.readFile(_file,'utf-8',function(err,data){
      console.log(_file)
      for(var i=0;i<a.length;i++){
      let reg = /a[i]/gim;
        if(reg.test(data)){
          if(all_api.indexOf(a[i])<=-1){
            console.log()
            all_api.push(a[i])
            console.log(all_api) 
          }
         
        }
      }
    })
  
}