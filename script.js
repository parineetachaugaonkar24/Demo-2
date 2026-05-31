const questions = [
    {
        question:"Which language is used in web browser ?",
        answers:["Javascript","Java","C"],
        correct:"Javascript"
    },
    {
        question:"What is fullform of CSS ?",
        answers:["Creative Style System","Cascading Style Sheet","Computing Style Sheet"],
        correct:"Cascading Style Sheet"
    },
    {
        question:"What is CSS used for ?",
        answers:["Scripting","Styling","Indexing"],
        correct:"Styling"
    }
];
const question=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextBtn=document.getElementById("next-btn");
let score=0;
let current=0;
function loadQuestion() {
    answerButtons.innerHTML="";
    question.innerText=questions[current].question;
    questions[current].answers.forEach(ans => {
        let btn=createElement("button");
        btn.innerText=ans;
        btn.classList.add("btn");
        btn.onclick= function() {
            if(ans == questions[current].correct)
            {
                btn.style.backgroundColor="lightgreen";
                score++;
            }else{
                btn.style.backgroundColor="lightcoral";
            }
            Array.from(answerButtons.children).forEach(button =>{
                button.disabled=true;
                if(button=questions[current].correct)
                {
                     button.style.backgroundColor="lightgreen";          
                }
            });
            nextBtn.style.display="block";
        };
        answerButtons.appendChild("btn");
    });
}
nextBtn.onclick = function(){
    current ++;
    if(current<questions.length)
    {
        loadQuestion();
        nextBtn.style.display="none";
    }else{
        question.innerText="Quiz Completed! Score:"+score+"/"+question.length;
        answerButtons.innerHTML="";
        nextBtn.innerText="Restart";
        nextBtn.onclick = function() {
            location.reload()
        };
    }
};
loadQuestion();