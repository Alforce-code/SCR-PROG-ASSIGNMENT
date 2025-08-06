let counter=0;
const negativeCounts = (arr)=>{

for (let i = 1; i <= arr.length; i++) {
      if(i<0)
      counter++;
    }
 
 console.log(counter)
}
negativeCounts([12,-2,-3,9,3,23,42,4,-6])