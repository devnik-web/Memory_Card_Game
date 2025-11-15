let cards=document.querySelectorAll(".card");
let flipArr=[false,false,false,false,false,
            false,false,false,false,false,false,
            false,false,false,false,false
];
let suffle_btn=document.getElementById("shuffle_btn");
let attemptsPara=document.getElementById("attemptsPara");
let pairsFoundPara=document.getElementById("pairsFound");
let suffleMsg=document.getElementById("suffle_msg");
let totalAttempts=0;
let totalPairFound=0;
let cardOrder=generateRandomOrder(); //the order in which the images will arrange
let selectCount=0;
let pairArr=[];
cards.forEach((card)=>{
    card.addEventListener("click",()=>
    {
        totalAttempts++;
        console.log("hii",card);
        let cardNum=card.getAttribute("id");
        if(!flipArr[cardNum]){
            card.style.transform="rotateY(180deg)";
            console.log("Card Clicked");
            flipArr[cardNum]=true;
            let img="images/"+cardOrder[cardNum]+".jpg";
            card.style.background=`url(${img}) center/cover no-repeat`;
            selectCount++;
            pairArr.push(card);
        }
        else{
            card.style.transform="rotateY(0deg)";
            card.style.background="url('images/thala.jpeg') center/cover no-repeat";
            flipArr[cardNum]=false;
            if(selectCount>0)
                selectCount--;

            pairArr.pop(card);
        }

        if(selectCount===2)
        {
            pairCheck();
        }

        console.log(selectCount);
        attemptsPara.innerText=`Attempts:${totalAttempts}`;
    })
});

suffle_btn.addEventListener("click",shuffleCards);

function generateRandomOrder()
{
    let shuffleArr=[];
    while(shuffleArr.length<16)
    {
        let num=Math.floor((Math.random()*8)+1);
        let flag=true;
        let count=0;
        for(val of shuffleArr)
        {
            if(val===num)
                count++;
            if(count===2)
            {
                flag=false;
                count=0;
                break;
            }
        }

        if(flag===true){
            shuffleArr.push(num);
        }
        else
            continue;
    }

    return shuffleArr;
}


function pairCheck(){
    selectCount=0;
    // console.log(pairArr);
    let first=pairArr[0].getAttribute("id");
    let second=pairArr[1].getAttribute("id");
    let card1=document.getElementById(first);
    let card2=document.getElementById(second);
    if(cardOrder[first]!==cardOrder[second])
    {
        setTimeout(()=>{
            card1.style.transform="rotateY(0deg)";
            card1.style.background="url('images/thala.jpeg') center/cover no-repeat";
            card2.style.transform="rotateY(0deg)";
            card2.style.background="url('images/thala.jpeg') center/cover no-repeat";
            flipArr[first]=false;
            flipArr[second]=false;
        },700);
    }
    else{
        card1.style.pointerEvents="none";
        card1.style.transform="rotateY(180deg) scale(0.9)";
        card1.style.transition="transform 0.6s";
        card2.style.pointerEvents="none";
        card2.style.transform="rotateY(180deg) scale(0.9)";
        card2.style.transition="transform 0.6s";
        totalPairFound++;
        pairsFoundPara.innerText=`Pair Found:${totalPairFound}`;
    }

    pairArr=[];
}

function shuffleCards()
{
    cardOrder=generateRandomOrder();
    cards.forEach((card)=>{
        let cardNum=card.getAttribute("id");
        card.style.transform="rotateY(0deg)";
        card.style.background="url('images/thala.jpeg') center/cover no-repeat";
        flipArr[cardNum]=false;
        card.style.pointerEvents="auto";
        card.style.transition="transform 0.6s";
    })
    pairArr=[];
    totalAttempts=0;
    totalPairFound=0;
    attemptsPara.innerText=`Attempts:${totalAttempts}`;
    pairsFoundPara.innerText=`Pair Found:${totalPairFound}`;
    suffleMsg.innerText="Deck Shuffled Successfully!";
    setTimeout(()=>
        {
        suffleMsg.innerText="";        
    },3000);
}