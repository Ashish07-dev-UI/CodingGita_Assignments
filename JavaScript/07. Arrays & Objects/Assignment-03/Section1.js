// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-1 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const book = {
    title : "Harry Potter",
    author : "JK Rawling",
    pages : 501
}



// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-2 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const nothing = {
    string : "string",
    num : 1234,
    bool : "true"
}



// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-3 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const person = {
    abc : "abc",
    def : 1234,
    ghi : "false",
    jkl : ["abc", "def", "ghi", "jkl", "mno"],
    mno : {
        pqr : "true",
        stu : "vwxyz"
    }
}

// console.log(person.jkl[1]);
// console.log(person.mno.pqr);


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-4 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const allType = {
    string : "string",
    num : 12345,
    bool : "false",
    arr : ["red", "blue", "green", "yellow"],
    obj : {
        name : "Rahul",
        age : 23,

    }
}




// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-5 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const student = {
    name : "Suresh",
    greet: function(){
        return "Hello, "+ this.name;
    }
}



// console.log(student.greet());



