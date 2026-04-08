console.log("Welcome to the Exercise");


let rand  = Math.random();
let first , second , third;
if(rand < 0.33)
   {
     second = "Crazy" 
   }
   else if(rand < 0.66 && rand >= 0.33)
   {
      second = "amazing"
   }
   else
   {
      second = "Fire"
   }
if(rand < 0.33)
{
  first = "Engine";
}
else if(rand < 0.66 && rand >= 0.33)
{
   first = "Foods";
}
else
{
   first = "Garments";
}

if(rand < 0.33)
   {
     second = "Crazy" 
   }
   else if(rand < 0.66 && rand >= 0.33)
   {
      second = "amazing"
   }
   else
   {
      second = "Fire"
   }
if(rand < 0.33)
   {
     second = "Crazy" 
   }
   else if(rand < 0.66 && rand >= 0.33)
   {
      second = "amazing"
   }
   else
   {
      second = "Fire"
   }


   if(rand < 0.33)
      {
        third = "Bros"
      }
      else if(rand < 0.66 && rand >= 0.33)
      {
         third = "Limited"
      }
      else
      {
         third = "Hub"
      }

      console.log(`${first} ${second} ${third}`);