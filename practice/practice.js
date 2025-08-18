let count = 0;

setInterval(() => {
    if (count < 5){
        count++;
        document.querySelector('.js-count').innerHTML = count;
    }else{
        document.querySelector('.js-count').innerHTML = "Count complete";
    }
    
}, 2000)
