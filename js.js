const quizData = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "Berlin", "Madrid", "Rome"],
        answer: "Paris"
    },
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "Who is the father of Computer?",
        options: ["Charles Babbage", "Alan Turing", "Bill Gates", "Elon Musk"],
        answer: "Charles Babbage"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Venus", "Jupiter"],
        answer: "Mars"
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        answer: "Pacific Ocean"
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["William Shakespeare", "Charles Dickens", "J.K. Rowling", "George Orwell"],
        answer: "William Shakespeare"
    },
    {
        question: "Which gas do plants use for photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        answer: "Carbon Dioxide"
    },
    {
        question: "What is 5 × 12?",
        options: ["50", "60", "55", "65"],
        answer: "60"
    },
    {
        question: "Which country invented paper?",
        options: ["India", "China", "Egypt", "Greece"],
        answer: "China"
    },
    {
        question: "What is the fastest land animal?",
        options: ["Cheetah", "Lion", "Horse", "Tiger"],
        answer: "Cheetah"
    }
];




// Select Pages for UI show!
let StartTest = document.querySelector('#StartTest');
let Quiz = document.querySelector('.Quiz');
let QuizCard = document.querySelector('.QuizCard')
let StartBtn = document.querySelector('#StartQuiz');
let NextQues = document.querySelector('.Next_Btn');
let Questionh1 = document.querySelector('.Question');
let options_ul = document.querySelector('.Options');
let ShowTime = document.querySelector('.ShowTime');
let totalQuestions = document.querySelector('#totalQuestions');
let QuestionCount = document.querySelector('#QuestionCount');
let PrevQues = document.querySelector('.Prev_Btn');
let error = document.querySelector('#Error')

Quiz.style.display = 'none'


let CurrentQues = 0;
let Score = 0;
let timeLeft;
let time;

const StartQuiz = () => {
    StartTest.style.display = "none";
    Quiz.style.display = "block";
    LoadQues()

};
StartBtn.addEventListener('click', StartQuiz);




let CurrentQuestion;
let LoadQues = () => {
    clearInterval(time);
    timeLeft = 15;
    ShowTime.textContent = `Time Left ${timeLeft}`;
    CurrentQuestion = quizData[CurrentQues];
    Questionh1.textContent = CurrentQuestion.question;
    totalQuestions.textContent = quizData.length;
    QuestionCount.textContent = CurrentQues + 1;

    options_ul.innerHTML = "";

    quizData[CurrentQues].options.forEach((options) => {
        let li = document.createElement('li');
        li.textContent = options;
        li.classList.add('li')
        li.addEventListener('click', () => Check(options))
        options_ul.appendChild(li);
    })
    startTimer()
};




const startTimer = () => {
    time = setInterval(() => {
        timeLeft = timeLeft - 1;  // timeleft --
        ShowTime.textContent = `Time Left: ${timeLeft}`;
        if (timeLeft == 0) {
            CurrentQues++   //  initial value 0 hai fir ++ ke baad 1 hogye CurrentQues! 
            if (CurrentQues < quizData.length)
                LoadQues()
            else {
                clearInterval(time)
                result()
                ShowTime.textContent = ''
                Questionh1.textContent = ''
                options_ul.textContent = ''
                NextQues.textContent = ''
            }
        }

        // ab ander he check horahi hai jis ke waja se result last ma show ho raha hai 

        // else {
        //     clearInterval(time);
        //     result();     
        // }
    }, 1000)

}

// maximum CurrentQues teen dafa plus hoga phel 0 1 2 


let AnsweredQuestions = {};
const Check = (options) => {

    if (AnsweredQuestions[CurrentQues]) {
        error.textContent = "❌ Don't Try To Give Answer Again!";
        return;
    }


    // AnsweredQuestions = { CurrentQues : ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"] }
    AnsweredQuestions[CurrentQues] = options
    let correct = quizData[CurrentQues].answer;
    if (correct === options) {
       //  Score = Score + 1  
       
       Score++ 
    }
    console.log(`Score is ${Score}`)
    clearInterval(time);
    error.textContent = ''
}


const NextFunc = () => {
    CurrentQues++;    // 0 1 2  
    if (CurrentQues < quizData.length) {  // 3 
        LoadQues()
    }
    else {
        ShowTime.textContent = ''
        clearInterval(time);
        Questionh1.textContent = ''
        options_ul.textContent = ''
        NextQues.style.display = 'none'
        PrevQues.style.display = 'none'
        result()

    }
};

NextQues.addEventListener('click', NextFunc);


PrevQues.addEventListener('click', () => {
    CurrentQues--;
    if (CurrentQues === 0) {
        LoadQues()
        clearInterval(time);

        if (AnsweredQuestions[CurrentQues]) {
            error.textContent = "❌ Don't Try To Give Answer Again!";
        } else {
            error.textContent = "";
        }
    }
  
   
})


const result = () => {
    let result_p = document.createElement('p');
    result_p.className = 'para'
    result_p.style.fontWeight = 'bold'
    result_p.style.fontSize = '20px'

    result_p.textContent = `Your Result is ${Score} / ${quizData.length}`
    QuizCard.append(result_p);
}








// displayoptions =  quizData[CurrentQues].options[i];

// displayoptions = displayoptions + `<button onclick('${}, ${} ,${}') >${displayoptions}</button>`


