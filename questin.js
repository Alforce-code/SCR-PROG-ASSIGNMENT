
let stringVar = "Hello World"; 
let numberVar = 42; 
let booleanVar = true;
let nullVar = null;
let undefinedVar;
let objectVar = {key: "value"}; 
let arrayVar = [1, 2, 3];
let functionVar = function() {};

console.log("String:", stringVar, typeof stringVar);
console.log("Number:", numberVar, typeof numberVar);
console.log("Boolean:", booleanVar, typeof booleanVar);
console.log("Null:", nullVar, typeof nullVar);
console.log("Undefined:", undefinedVar, typeof undefinedVar);
console.log("Object:", objectVar, typeof objectVar);
console.log("Array:", arrayVar, typeof arrayVar);
console.log("Function:", functionVar, typeof functionVar);


let arr = [1, 2, 3];
let obj = {name: "John"};


console.log("Type of arr:", typeof arr);
console.log("Type of 'hello':", typeof "hello"); 

console.log("arr instanceof Array:", arr instanceof Array); 
console.log("obj instanceof Object:", obj instanceof Object); 

console.log("Before delete:", obj);
delete obj.name;
console.log("After delete:", obj); 


let a = 5;
let b = 10;
let product = a * b;
console.log("Product:", product); 


if (a > 0 && b > 0) {
    console.log("Both numbers are positive");
}
let result = a > b ? "a is greater" : "b is greater";
console.log(result);

console.log("Original a:", a); 
a++;
console.log("After increment:", a); 
a--;
console.log("After decrement:", a); 


let sum = 0;
for (let i = 0; i <= 200; i++) {
    if (i % 10 === 0) {
        sum += i;
    }
}
console.log("Sum of numbers divisible by 10 from 0 to 200:", sum);






let timeOfTheDay = "morning"; 

if (timeOfTheDay === "morning") {
    console.log("Good morning user");
} else if (timeOfTheDay === "afternoon") {
    console.log("Good afternoon user");
} else if (timeOfTheDay === "evening") {
    console.log("Good evening user");
} else {
    console.log("Hello user");
}


switch (timeOfTheDay) {
    case "morning":
        console.log("Good morning user");
        break;
    case "afternoon":
        console.log("Good afternoon user");
        break;
    case "evening":
        console.log("Good evening user");
        break;
    default:
        console.log("Hello user");
}



for (let i = 0; i < 10; i++) {
    if (i === 3) {
        continue; 
    }
    if (i === 8) {
        break; 
    }
    console.log(i);
}



for (let i = 1; i <= 100; i++) {
    let output = "";
    if (i % 3 === 0) output += "Fizz";
    if (i % 5 === 0) output += "Buzz";
    console.log(output || i);
}



function calculateHypotenuse(adjacent, opposite) {
    return Math.sqrt(adjacent ** 2 + opposite ** 2);
}

console.log("Hypotenuse for sides 3 and 4:", calculateHypotenuse(3, 4)); 




function countVowels(sentence) {
    const vowels = "aeiouAEIOU";
    let count = 0;
    for (let char of sentence) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

console.log('Vowels in "Hello World":', countVowels("Hello World")); 



const postLiteral = {
    postId: "123456789",
    author: {
        userId: "ugyy7gh7",
        name: "John Doe",
        profilePicture: "https://url.net/123/pic.jpg"
    },
    content: [
        { mediaType: "image", mediaUrl: "https://url.net/123/pic3.jpg" },
        { mediaType: "video", mediaUrl: "https://url.net/123/pic4.jpg" }
    ],
    engagements: {
        likes: 254,
        loves: 34,
        haha: 67,
        wow: 23,
        sad: 0,
        angry: 0,
        shares: 45
    },
    comments: [
        {
            commentId: "c767",
            userId: "uytutyt6",
            text: "Gojasi wa kwathu!",
            timestamp: "2025-08-04T09:15:00Z"
        },
        {
            commentId: "c768",
            userId: "yyytywe",
            text: "Looking great my dear!",
            timestamp: "2025-08-04T09:15:00Z"
        }
    ],
    privacy: "public",
    createdAt: "2025-08-04T08:30:00Z",
    updatedAt: "2025-08-04T09:00:00Z",
    tags: ["Alice Wawukali", "James Wantali", "Peter Woyera"]
};


class Post {
    constructor(postId, author, content, engagements, comments, privacy, createdAt, updatedAt, tags) {
        this.postId = postId;
        this.author = author;
        this.content = content;
        this.engagements = engagements;
        this.comments = comments;
        this.privacy = privacy;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.tags = tags;
    }
}

const postClass = new Post(
    "123456789",
    {
        userId: "ugyy7gh7",
        name: "John Doe",
        profilePicture: "https://url.net/123/pic.jpg"
    },
    [
        { mediaType: "image", mediaUrl: "https://url.net/123/pic3.jpg" },
        { mediaType: "video", mediaUrl: "https://url.net/123/pic4.jpg" }
    ],
    {
        likes: 254,
        loves: 34,
        haha: 67,
        wow: 23,
        sad: 0,
        angry: 0,
        shares: 45
    },
    [
        {
            commentId: "c767",
            userId: "uytutyt6",
            text: "Gojasi wa kwathu!",
            timestamp: "2025-08-04T09:15:00Z"
        },
        {
            commentId: "c768",
            userId: "yyytywe",
            text: "Looking great my dear!",
            timestamp: "2025-08-04T09:15:00Z"
        }
    ],
    "public",
    "2025-08-04T08:30:00Z",
    "2025-08-04T09:00:00Z",
    ["Alice Wawukali", "James Wantali", "Peter Woyera"]
);


function PostFunc(postId, author, content, engagements, comments, privacy, createdAt, updatedAt, tags) {
    this.postId = postId;
    this.author = author;
    this.content = content;
    this.engagements = engagements;
    this.comments = comments;
    this.privacy = privacy;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.tags = tags;
}

const postFunc = new PostFunc(
    "123456789",
    {
        userId: "ugyy7gh7",
        name: "John Doe",
        profilePicture: "https://url.net/123/pic.jpg"
    },
    [
        { mediaType: "image", mediaUrl: "https://url.net/123/pic3.jpg" },
        { mediaType: "video", mediaUrl: "https://url.net/123/pic4.jpg" }
    ],
    {
        likes: 254,
        loves: 34,
        haha: 67,
        wow: 23,
        sad: 0,
        angry: 0,
        shares: 45
    },
    [
        {
            commentId: "c767",
            userId: "uytutyt6",
            text: "Gojasi wa kwathu!",
            timestamp: "2025-08-04T09:15:00Z"
        },
        {
            commentId: "c768",
            userId: "yyytywe",
            text: "Looking great my dear!",
            timestamp: "2025-08-04T09:15:00Z"
        }
    ],
    "public",
    "2025-08-04T08:30:00Z",
    "2025-08-04T09:00:00Z",
    ["Alice Wawukali", "James Wantali", "Peter Woyera"]
);


postLiteral.comments.push({
    commentId: "c769",
    userId: "newuser123",
    text: "Great post!",
    timestamp: new Date().toISOString()
});

postLiteral.engagements.likes++;
delete postLiteral.tags[0]; 

const postJSON = JSON.stringify(postLiteral);
console.log("JSON representation:", postJSON);

const postFromJSON = JSON.parse(postJSON);
console.log("JS object from JSON:", postFromJSON);




function countEachVowel(sentence) {
    const vowels = { a: 0, e: 0, i: 0, o: 0, u: 0 };
    for (let char of sentence.toLowerCase()) {
        if (vowels.hasOwnProperty(char)) {
            vowels[char]++;
        }
    }
    return vowels;
}

console.log('Vowel counts in "Beautiful day at the zoo":', 
    countEachVowel("Beautiful day at the zoo"));



    
function calculateHypotenuse(adjacent, opposite) {
    return Math.sqrt(adjacent ** 2 + opposite ** 2);
}

console.log("Hypotenuse for sides 3 and 4:", calculateHypotenuse(3, 4)); 




function countVowels(sentence) {
    const vowels = "aeiouAEIOU";
    let count = 0;
    for (let char of sentence) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

console.log('Vowels in "Hello World":', countVowels("Hello World")); 



const postLiteral = {
    postId: "123456789",
    author: {
        userId: "ugyy7gh7",
        name: "John Doe",
        profilePicture: "https://url.net/123/pic.jpg"
    },
    content: [
        { mediaType: "image", mediaUrl: "https://url.net/123/pic3.jpg" },
        { mediaType: "video", mediaUrl: "https://url.net/123/pic4.jpg" }
    ],
    engagements: {
        likes: 254,
        loves: 34,
        haha: 67,
        wow: 23,
        sad: 0,
        angry: 0,
        shares: 45
    },
    comments: [
        {
            commentId: "c767",
            userId: "uytutyt6",
            text: "Gojasi wa kwathu!",
            timestamp: "2025-08-04T09:15:00Z"
        },
        {
            commentId: "c768",
            userId: "yyytywe",
            text: "Looking great my dear!",
            timestamp: "2025-08-04T09:15:00Z"
        }
    ],
    privacy: "public",
    createdAt: "2025-08-04T08:30:00Z",
    updatedAt: "2025-08-04T09:00:00Z",
    tags: ["Alice Wawukali", "James Wantali", "Peter Woyera"]
};


class Post {
    constructor(postId, author, content, engagements, comments, privacy, createdAt, updatedAt, tags) {
        this.postId = postId;
        this.author = author;
        this.content = content;
        this.engagements = engagements;
        this.comments = comments;
        this.privacy = privacy;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.tags = tags;
    }
}

const postClass = new Post(
    "123456789",
    {
        userId: "ugyy7gh7",
        name: "John Doe",
        profilePicture: "https://url.net/123/pic.jpg"
    },
    [
        { mediaType: "image", mediaUrl: "https://url.net/123/pic3.jpg" },
        { mediaType: "video", mediaUrl: "https://url.net/123/pic4.jpg" }
    ],
    {
        likes: 254,
        loves: 34,
        haha: 67,
        wow: 23,
        sad: 0,
        angry: 0,
        shares: 45
    },
    [
        {
            commentId: "c767",
            userId: "uytutyt6",
            text: "Gojasi wa kwathu!",
            timestamp: "2025-08-04T09:15:00Z"
        },
        {
            commentId: "c768",
            userId: "yyytywe",
            text: "Looking great my dear!",
            timestamp: "2025-08-04T09:15:00Z"
        }
    ],
    "public",
    "2025-08-04T08:30:00Z",
    "2025-08-04T09:00:00Z",
    ["Alice Wawukali", "James Wantali", "Peter Woyera"]
);


function PostFunc(postId, author, content, engagements, comments, privacy, createdAt, updatedAt, tags) {
    this.postId = postId;
    this.author = author;
    this.content = content;
    this.engagements = engagements;
    this.comments = comments;
    this.privacy = privacy;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.tags = tags;
}

const postFunc = new PostFunc(
    "123456789",
    {
        userId: "ugyy7gh7",
        name: "John Doe",
        profilePicture: "https://url.net/123/pic.jpg"
    },
    [
        { mediaType: "image", mediaUrl: "https://url.net/123/pic3.jpg" },
        { mediaType: "video", mediaUrl: "https://url.net/123/pic4.jpg" }
    ],
    {
        likes: 254,
        loves: 34,
        haha: 67,
        wow: 23,
        sad: 0,
        angry: 0,
        shares: 45
    },
    [
        {
            commentId: "c767",
            userId: "uytutyt6",
            text: "Gojasi wa kwathu!",
            timestamp: "2025-08-04T09:15:00Z"
        },
        {
            commentId: "c768",
            userId: "yyytywe",
            text: "Looking great my dear!",
            timestamp: "2025-08-04T09:15:00Z"
        }
    ],
    "public",
    "2025-08-04T08:30:00Z",
    "2025-08-04T09:00:00Z",
    ["Alice Wawukali", "James Wantali", "Peter Woyera"]
);


postLiteral.comments.push({
    commentId: "c769",
    userId: "newuser123",
    text: "Great post!",
    timestamp: new Date().toISOString()
});

postLiteral.engagements.likes++;
delete postLiteral.tags[0]; 

const postJSON = JSON.stringify(postLiteral);
console.log("JSON representation:", postJSON);

const postFromJSON = JSON.parse(postJSON);
console.log("JS object from JSON:", postFromJSON);




function countEachVowel(sentence) {
    const vowels = { a: 0, e: 0, i: 0, o: 0, u: 0 };
    for (let char of sentence.toLowerCase()) {
        if (vowels.hasOwnProperty(char)) {
            vowels[char]++;
        }
    }
    return vowels;
}

console.log('Vowel counts in "Beautiful day at the zoo":', 
    countEachVowel("Beautiful day at the zoo"));


 
const todos = [
    { description: "Finish JavaScript assignment", dueDate: "2025-08-10", done: false },
    { description: "Call plumber for kitchen leak", dueDate: "2025-08-07", done: true },
    { description: "Book doctor appointment", dueDate: "2025-08-15", done: false },
    { description: "Clean the garage", dueDate: "2025-08-20", done: false }
];

todos.forEach(todo => {
    console.log(`${todo.description} - Due: ${todo.dueDate}`);
});

const incompleteTodos = todos.filter(todo => !todo.done);
console.log("Incomplete todos:", incompleteTodos);


const garageTodo = todos.find(todo => todo.description === "Clean the garage");
console.log("Garage todo:", garageTodo);



function convertSecondsToMinutes() {
    const seconds = prompt("Enter the number of seconds:");
    const minutes = seconds / 60;
    alert(`${seconds} seconds is equal to ${minutes.toFixed(2)} minutes`);
}
convertSecondsToMinutes();




function changeBackgroundColor() {
    const colors = ["#FF5733", "#33FF57", "#3357FF", "#F033FF", "#FF33F0"];
    let index = 0;
    
    setInterval(() => {
        document.body.style.backgroundColor = colors[index];
        index = (index + 1) % colors.length;
    }, 10000);
}


window.onload = changeBackgroundColor;



function displayClock() {
    const clockElement = document.createElement("div");
    document.body.appendChild(clockElement);
    
    function updateClock() {
        const now = new Date();
        clockElement.textContent = now.toLocaleTimeString();
    }
    
    setInterval(updateClock, 1000);
    updateClock();
}

window.onload = displayClock;




function updateElements() {
    const h1 = document.querySelector("h1");
    const p = document.querySelector("p");
    
    if (h1) h1.textContent = "Updated Heading";
    if (p) p.textContent = "This paragraph content has been updated via JavaScript.";
}

window.onload = updateElements;





const data = [
    { text: "Welcome", color: "red", fontSize: "24px" },
    { text: "to our", color: "green", fontSize: "32px" },
    { text: "website", color: "blue", fontSize: "40px" }
];

function createStyledElements() {
    data.forEach(item => {
        const h1 = document.createElement("h1");
        h1.textContent = item.text;
        h1.style.color = item.color;
        h1.style.fontSize = item.fontSize;
        document.body.appendChild(h1);
    });
}

window.onload = createStyledElements;



 