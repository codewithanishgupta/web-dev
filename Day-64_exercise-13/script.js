function createCard(title, cName, views, monthsOld, duration, thumbnail){
    // Finish this function

    let viewStr 

    if (viewStr < 100){
        viewStr = views;
    }else if(views > 100000){
        viewStr = views/1000000 + "M";
    }else{
        viewStr = views / 1000 + "K"
    }

    let html = `<div class="card">
            <div class="image">
                <img src="${thumbnail}">

                <div class="capsule">${duration}</div>
            </div>
            <div class="text">
                <h1>${title}</h1>
                <p>${cName} . ${viewStr} views . ${monthsOld} months ago</p>
            </div>
        </div>`

    document.querySelector(".container").innerHTML =document.querySelector(".container").innerHTML + html
}

let btn = document.getElementById("btn")



btn.addEventListener("click", ()=>{
    createCard("Introduction to Backend | Sigma Web Dev video #2", "CodeWithHarry", 5600000, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")

})




// createCard("Introduction to Backend | Sigma Web Dev video #2", "CodeWithHarry", 5600000, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")

// createCard("Introduction to fornted | JS series #2", "CodeWithAnishgupta", 90000000, 9, "4:55", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")

// createCard("Introduction to Python | Sigma Python video #2", "StudyWorrior", 6700000, 9, "37:32", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")