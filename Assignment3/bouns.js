

var longestCommonPrefix = function(strs) { 
   let commonPrefix = "";
   const length = strs[0].length
   const firstItem = strs[0]
//    const secondItem = strs[1]
//    const thirdItem = strs[2]

   for(let i=0; i< length;i++){
    const letter = firstItem.charAt(i)

        // const firstItemLetter = firstItem.charAt(i)
        // const secondItemLetter = secondItem.charAt(i)
        // const thirdItemLetter = thirdItem.charAt(i)
        // if(firstItemLetter == secondItemLetter && secondItemLetter == thirdItemLetter){
        //     commonPrefix += firstItemLetter
        // }else{
        //     break;
        // }



        for(let j=0; j < strs.length;j++){

            const item = strs[j]
            if(item.charAt(i) != letter){
                return commonPrefix;
            }
        
        }
        commonPrefix += letter
   }
    return commonPrefix;

};