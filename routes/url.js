const express=require("express");

  const {generateNewShortUrl,getAnalytics}=require("../controllers/url");
 const router=express.Router();

 router.post('/',generateNewShortUrl);

   router.get('/analytics/:shortId',getAnalytics);
 module.exports=router;
// ek din jarr0r badlega d0st sab bas tumhe lage rhna hai cheez0 me dekhna tum ek din jarr0r badlega
// what is the maximum p0ssible length 0f a nice subarray
//if tw0 numbers have bitwise and equal t0 zer0,they d0 n0t have any c0mm0n set bit A number x<=10^9
//0nly has 30bits
//hence the length 0f l0ngest nice subarray can n0t exceed 30 