let boxes = document.getElementsByClassName("boxes");
let legend = document.getElementsByClassName("legend");


let random = (number, addition) => {
    let random = Math.floor(Math.random() * number) + 1;

    if (random < 5){
        return random += addition;
    }

    else{
        return random;
    }
}


let amount = 0;
let heights = [];

let summon = () => {
    for (let i = 0; i < random(15, 5); ++i){
        let value = random(30, 5);
        let smallBox = document.createElement("div");
        smallBox.className = "small-box";
        smallBox.style.height = value + 'vh';
        
        boxes[0].appendChild(smallBox);

        let info = document.createElement("div");
        info.className = "info";
        info.innerHTML = value + 'vh';
        legend[0].appendChild(info);
    }
}

let bubble_sort = async () => {
    let length = boxes[0].children.length;
    let elements = [];

    for (let i = 0; i < length; ++i) {
        elements[i] = legend[0].children[i].innerHTML.replace("vh", '');
        elements[i] = parseInt(elements[i]);
    }

    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    for (let i = 0; i < length; ++i) {
        let swapped = false;
        
        for (let j = 0; j < length - i - 1; ++j) {
            // Highlight the current elements being compared
            boxes[0].children[j].style.backgroundColor = "yellow";
            boxes[0].children[j+1].style.backgroundColor = "yellow";
            legend[0].children[j].style.backgroundColor = "yellow";
            legend[0].children[j+1].style.backgroundColor = "yellow";
            
            await delay(300); // Pause for visualization
            
            if (elements[j] > elements[j+1]) {
                [elements[j], elements[j+1]] = [elements[j+1], elements[j]];
                
                boxes[0].children[j].style.transition = "all 0.3s ease";
                boxes[0].children[j+1].style.transition = "all 0.3s ease";
                
                boxes[0].children[j].style.backgroundColor = "red";
                boxes[0].children[j+1].style.backgroundColor = "red";
                legend[0].children[j].style.backgroundColor = "red";
                legend[0].children[j+1].style.backgroundColor = "red";
                
                await delay(300); 
                
                const node1 = boxes[0].children[j];
                const node2 = boxes[0].children[j+1];
                boxes[0].insertBefore(node2, node1);
                
                const legendNode1 = legend[0].children[j];
                const legendNode2 = legend[0].children[j+1];
                legend[0].insertBefore(legendNode2, legendNode1);
                
                swapped = true;
            }
            
            if (elements[j] <= elements[j+1]) {
                boxes[0].children[j].style.backgroundColor = "";
                boxes[0].children[j+1].style.backgroundColor = "";
                legend[0].children[j].style.backgroundColor = "";
                legend[0].children[j+1].style.backgroundColor = "";
            }
            
            await delay(300);
        }
        
        boxes[0].children[length - i - 1].style.backgroundColor = "green";
        legend[0].children[length - i - 1].style.backgroundColor = "green";
        
        if (!swapped) break;
    }
    
    // Final coloring to show completion
    for (let i = 0; i < length; i++) {
        boxes[0].children[i].style.backgroundColor = "green";
        legend[0].children[i].style.backgroundColor = "green";
    }

    delay(300);

    for (let i = 0; i < length; i++) {
        boxes[0].children[i].style.backgroundColor = "orange";
        legend[0].children[i].style.backgroundColor = "";
    }
}


let selection_sort = async () => {
    let delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    
    let length = boxes[0].children.length;
    let elements = [];

    for (let i = 0; i < length; ++i) {
        elements[i] = legend[0].children[i].innerHTML.replace("vh", '');
        elements[i] = parseInt(elements[i]);
    }

    for (let i = 0; i < length; ++i){
        let min = i;

        for (let j = i + 1; j < length; ++j){
            if (elements[j] < elements[min]){
                boxes[0].children[min].style.backgroundColor = "";
                legend[0].children[min].style.backgroundColor = "";
                
                min = j;
                
                await delay(300);
                boxes[0].children[min].style.backgroundColor = "red";
                legend[0].children[min].style.backgroundColor = "red";
            }

            boxes[0].children[j].style.backgroundColor = "";
            legend[0].children[j].style.backgroundColor = "";
        }

        await delay(300);
        [elements[i], elements[min]] = [elements[min], elements[i]];
        
        let box1 = boxes[0].children[i];
        let box2 = boxes[0].children[min];
        let legend1 = legend[0].children[i];
        let legend2 = legend[0].children[min];

        let box1_clone = box1.cloneNode(true);
        let box2_clone = box2.cloneNode(true);
        boxes[0].insertBefore(box2, box1);
        
        console.log(elements);
    }
}