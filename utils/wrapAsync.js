//  function wrapAsync(fn){
//     return function(req,res,next){
//         fn(req,res,next).catch(next);
//     }
// }    

// also can be writtn as below 
   
  
  
  module.exports=(fn)=>{
    return (req,res,next) => {
        fn(req,res,next).catch(next);
    }
}