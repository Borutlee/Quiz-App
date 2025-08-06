let btn = document.getElementById("btn");
let quest = document.getElementsByClassName('quest')[0];
let main = document.getElementsByClassName('container')[0];
let title = document.getElementById("title");
let options = document.getElementsByClassName("options")[0];
let timer = document.getElementsByClassName('timer')[0];
let next = document.getElementsByClassName('next')[0];
let amount = document.getElementById('amount');
let progress = document.getElementById('progress');
let x = 10;
let changeQ = 0;
let all = [];
let countdown;
let correctCounter = 0;
let checkedAnswer = false;

title.style = 'display:none;';
timer.style = 'display:none;';
amount.style = 'display:none;';
next.style = 'display:none;';

// start button

btn.onclick = function (){
    
    title.style = 'display:block;';
    timer.style = 'display:block; margin-bottom: 10px;';
    amount.style = 'display:block; margin-bottom: 10px; width:100%; background-color : rgba(255, 255, 255, 0.603); border-radius: 20px; height:10px; margin-top: 15px;';
    btn.style = 'display:none;';
    next.style = 'display:block;';
    
    

    fetch('https://opentdb.com/api.php?amount=5&category=18&difficulty=medium&type=multiple')
    .then(response => response.json())
    .then(data => {
        all = data.results;
        showquestion(changeQ)

        
    })
}

// Next button
document.querySelector('.warn').style = 'display: none;';

next.onclick = () => {

    if (!checkedAnswer) {
        document.querySelector('.warn').textContent = 'Please Choose An Answer';
        document.querySelector('.warn').style = 'color : red; display: block';
        setTimeout(() => {
            document.querySelector('.warn').textContent = '';
        }, 1500);
        return;
    }


    clearInterval(countdown)
    x= 10;
    timercountdown();
    changeQ++;
    if (changeQ < all.length){
        showquestion(changeQ);
        updateProgress(changeQ, all.length);
    }
    else {
        next.textContent = 'Show Result';
        clearInterval(countdown)
        if (next.textContent === 'Show Result' && !document.querySelector('.result')){
            let result = document.createElement('div')
            result.className = 'result';
           
            let points = document.createElement('span')
            points.className = 'points';
            points.textContent = `${correctCounter} / ${all.length} `
           
            let restart = document.createElement('span')
            restart.className = 'restart';
            restart.textContent = 'Restart'
            restart.addEventListener('click', () => {
                location.reload();
            })
           
            main.appendChild(result);
            result.appendChild(points)
            result.appendChild(restart)
           

        }

    }
}

// Questions function

function showquestion(index) {
    timercountdown();
    let question = all[changeQ];

    checkedAnswer = false;

    quest.innerHTML = '';
    options.innerHTML = '';

    let Q = document.createElement("span");
    console.log(question)
    Q.textContent = question.question;
    quest.appendChild(Q);
    title.textContent = question.category;

    let answers = [...question.incorrect_answers, question.correct_answer];

    // shuffle
    for (let i = answers.length - 1; i > 0 ; i--){
        let x = Math.floor(Math.random() * (i + 1));
        [answers[i], answers[x]] = [answers[x], answers[i]]; 
    }
    
    
    answers.forEach(answer => {
        let option = document.createElement("li");
        option.className = 'option';

        let a = document.createElement('a');
        a.textContent = answer;
        option.appendChild(a);
        options.appendChild(option);
        
        option.addEventListener('click', function(){
            checkedAnswer = true;
            if (answer == question.correct_answer){
                correctCounter++;
                this.style = 'background-color: green; color : white';
                    options.querySelectorAll('li').forEach(li => {
                        if(li !== this){
                            li.style.opacity = '0.5';
                            li.style.pointerEvents = 'none';
                        }
                    })
            }
            else{
                this.style = 'background-color: red; color : white'
                options.querySelectorAll('li').forEach(li => {
                    if (li.textContent === question.correct_answer){
                        li.style = 'background-color: green; color : white; transition-delay: 0.3s; opacity:0.5';
                        li.style.pointerEvents = 'none';
                    }
                    
                    else if(li !== this){
                        li.style.opacity = '0.5';
                        li.style.pointerEvents = 'none';
                    }
                })
            }
        });
    })
    
}

// progress bar

function updateProgress(index, totalquestion) {
    let precentage = ((index + 1) / totalquestion) * 100;
    progress.style.width = `${precentage}%`;
}

// countdown function

function timercountdown(){
    x =10;
    clearInterval(countdown)
    
    timer.textContent = `time-left: ${x}`;
    --x;
    
    countdown = setInterval(() => {
        timer.textContent = `time-left: ${x}`;
        --x;
        if (x === -1){
            clearInterval(countdown)
            changeQ++;
            if (changeQ < all.length){
                showquestion(changeQ);
                updateProgress(changeQ, all.length);
            }
        }
    }, 1000);

}
