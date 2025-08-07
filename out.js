// // const arr=[1, ,3];
// // const res=arr.map((x)=>x*2)
// // console.log(res);
//  console.log("Name: neelam joshi Hobbies: T.V,web surffing");
//  console.log("45*2-10 = ",45*2-10);

// const newdate=new Date();
// console.log("Current year:",newdate.getFullYear());
// console.log("Current month:",newdate.getMonth());

// console.log("Current date:",newdate.getDate());


// const first_name= "neelam";
// const Second_name="joshi";
// console.log("Full Name: ",first_name+ " "+ Second_name);

// console.log("fullName: " , `${first_name} ${Second_name}`);
// console.error("somthing goes wrong");
// console.warn("clear warning");
// console.log("12 squre:", 12*12);

// var a= true;
// console.log("type of a:",typeof(a));

// var age=19;
// if(age>18)
//     console.log(true)
// else
// console.log(false)

// console.log(100/0);

// const pi=Math.PI;
// console.log(pi.toFixed(2));

// let abc=5;
// console.log(abc);
// abc=90;
// console.log("after resaaign:",abc);

// console.log("type of null: ",typeof(null));
// console.log("null===null : ",null===null);
// console.log("NaN===Nan : ",NaN===NaN);

// const ab=[1,2,3,4];
// console.log(ab);
// ab.pop();
// console.log(ab);
// ab.push(8);
// console.log(ab);

// console.log(" 1 to 50 :")
// for(i=1;i<51;i++)
// {
//     console.log(i);
// }


// let ac=1;
// let sum=0;
// while(ac<11)
// {
//     sum=sum+ac;
//     ac++;
// }
// console.log("sum of 10 numbers :",sum);

// let str="Bittu";
// for(let b of str)
// {
//     console.log(b);
// }

// for(let odd=1;odd<21;odd++)
// {
//     if(odd%2===0){}
//     else
// console.log("odd numbers :",odd);
// }

// var abq=5;
// do{
//     console.log(abq);
//     abq--;
// }
// while(abq>0)

//     let fact=1;
//     for(let io=5;io>0;io--)
//     {
//         fact=fact*io;
//     }
//     console.log("factorial of a :",fact)

    var hold=1;
    for( var i=1;i<4;i++)
    {
        var str="";
        for( var j=1;j<4;j++)
        {
            str+=`${hold} `;
            hold++;
        }
        console.log(str);
    }

    var aj= [1,2,3,4,5,6]
    for(var i=aj.length-1;i>=0;i--)
    {
        console.log(aj[i]);
    }