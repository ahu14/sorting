let boxes = document.getElementsByClassName("boxes");
let legend = document.getElementsByClassName("legend");


let random = (number, addition) => {
    let random = Math.floor(Math.random() * number) + 1;

    if (random < 5){
        return random + addition;
    }

    else{
        return random;
    }
}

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

let delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let get_info = () => {
    let length = boxes[0].children.length;
    let elements = [];

    for (let i = 0; i < length; ++i) {
        elements[i] = legend[0].children[i].innerHTML.replace("vh", '');
        elements[i] = parseInt(elements[i]);
    }

    return {length : length, elements: elements};
}

let edit_elements = (index, color) => {
    boxes[0].children[index].style.backgroundColor = color;
    legend[0].children[index].style.backgroundColor = color;
}

let highlightAll = async (length, color) => {
    for (let i = 0; i < length; ++i){
        edit_elements(i, color);
        await delay(300);
    }
}


let bubble_sort = async () => {
    let {length, elements} = get_info();

    for (let i = 0; i < length; ++i) {
        let swapped = false;
        
        for (let j = 0; j < length - i - 1; ++j) {
            edit_elements(j, "yellow");
            edit_elements(j+1, "yellow");

            await delay(300);
            
            if (elements[j] > elements[j+1]) {
                [elements[j], elements[j+1]] = [elements[j+1], elements[j]];
                
                boxes[0].children[j].style.transition = "all 0.3s ease";
                boxes[0].children[j+1].style.transition = "all 0.3s ease";
                
                edit_elements(j, "red");
                edit_elements(j+1, "red");
                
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
                edit_elements(j, "");
                edit_elements(j+1, "");
            }
            
            await delay(300);
        }
        
        edit_elements(length-i-1, "green");
        if (!swapped) break;
    }
    
    highlightAll(length, "green");
    delay(300);
    highlightAll(length, "");
}


let selection_sort = async () => {  
    let {length, elements} = get_info();

    for (let i = 0; i < length; ++i){
        let min = i;
        edit_elements(min, "red");
        await delay(300);

        for (let j = i + 1; j < length; ++j){
            edit_elements(j, "blue");
            await delay(300);

            if (elements[j] < elements[min]){
                edit_elements(min, "");
                min = j;
                edit_elements(min, "red");
                await delay(300);
            }

            if (j !== min) {
                edit_elements(j, "");
            }
        }

        [elements[i], elements[min]] = [elements[min], elements[i]];

        if (i !== min) {
            const tempBox = boxes[0].children[i].outerHTML;
            const tempLegend = legend[0].children[i].outerHTML;
            
            boxes[0].children[i].outerHTML = boxes[0].children[min].outerHTML;
            boxes[0].children[min].outerHTML = tempBox;
            
            legend[0].children[i].outerHTML = legend[0].children[min].outerHTML;
            legend[0].children[min].outerHTML = tempLegend;
        }

        edit_elements(i, "green");
        
        if (i !== min) {
            edit_elements(min, "");
        }
        
        await delay(300);
    }

    highlightAll(length, "green");
    delay(300);
    highlightAll(length, "");
}


let insertion_sort = async () => {    
    let {length, elements} = get_info();

    for (let i = 1; i < length; i++) {
        let key = elements[i];
        let j = i - 1;
        
        edit_elements(i, "red");
        await delay(300);

        while (j >= 0 && elements[j] > key) {
            edit_elements(j, "blue");
            await delay(300);
            
            elements[j + 1] = elements[j];

            boxes[0].children[j + 1].style.height = boxes[0].children[j].style.height;
            legend[0].children[j + 1].innerHTML = legend[0].children[j].innerHTML;
            
            edit_elements(j, "");

            j = j - 1;
        }
        
        elements[j + 1] = key;
        
        boxes[0].children[j + 1].style.height = key + "vh";
        legend[0].children[j + 1].innerHTML = key + "vh";
        
        edit_elements(j+1, "green"); 
        await delay(300);
        
        edit_elements(j+1, "");
    }

    for (let i = 0; i < length; i++) {
        edit_elements(i, "green");
        await delay(100);
    }

    highlightAll(length, "");
}


let counting_sort = async () => {
    let {length, elements} = get_info();
    let index = new Array(31).fill(0);
    let sorted = [];

    for (let i = 0; i < length; ++i) {
        let currentValue = elements[i];
        edit_elements(i, "#ffeb3b");
        await delay(400);
        
        index[currentValue]++;
        
        console.log(`Value ${currentValue} count: ${index[currentValue]}`);
        
        boxes[0].children[i].style.transform = "scale(1.1)";
        await delay(200);
        boxes[0].children[i].style.transform = "scale(1)";
        
        edit_elements(i, "#bbdefb");
        await delay(200);
    }

    let currentPosition = 0;
    
    for (let value = 0; value < 31; value++) {
        while (index[value] > 0) {
            boxes[0].children[currentPosition].style.height = value + "vh";
            legend[0].children[currentPosition].innerHTML = value + "vh";
    
            edit_elements(currentPosition, "#ff9800");
            boxes[0].children[currentPosition].style.transform = "scale(1.2)";
            await delay(300);
            
            boxes[0].children[currentPosition].style.transform = "scale(1)";
            edit_elements(currentPosition, "#4caf50");
            await delay(200);
            
            sorted.push(value);
            index[value]--;
            currentPosition++;
        }
    }

    for (let i = 0; i < length; i++) {
        edit_elements(i, "#66bb6a");
        boxes[0].children[i].style.transform = "scale(1.1)";
        await delay(100);
        boxes[0].children[i].style.transform = "scale(1)";
    }

    await delay(300);
    highlightAll(length, "");
}