
import {  GoogleGenAI,Type } from "@google/genai";
import readlineSync from "readline-sync";
import "dotenv/config";


const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });



const get_weather_info = async function({city}){
    const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=d6a3bcd7a43c4ed59c2155208252404&q=${city}&aqi=no`);
    const data = await response.json();
    return data;
}
const get_cryptocurrency = async function ({coin}){
    const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&ids=${coin}`);
    const data = await response.json();
    return data;
}

const cryptocurrency = {
    name : "get_cryptocurrency",
    description :"We can give you the current price or other information related to cryptocurrency like bitcoin and ethereum etc",
    parameters :{
        type : Type.OBJECT,
        properties : {
            coin : {
                type : Type.STRING,
                description: "It will be the name of the cryptocurrency like bitcoin, ethereum, etc"
            }
        },
        required:['coin']
    }

}
const get_weather =  {
    name : "get_weather_info",
    description : "You can get the current weather information of any city like london, goa etc",
    parameters : {
        type : Type.OBJECT,
        properties:{
            city : {
                type : Type.STRING,
                description:"Name of the city for which I have to fetch weather information like london, goa etc"
            }
        },
        required : ['city']
    }
}

const tools = [
    {
    functionDeclarations:[cryptocurrency,get_weather]
    }
]

const functionName = {
    "get_weather_info" : get_weather_info,
    "get_cryptocurrency":get_cryptocurrency

}



let History = [];
async function runAgent(){
   
   
   while(true){
   
        const result =await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents : History,
            config : {tools}
        })

        if(result.functionCalls && result.functionCalls.length > 0){

            const functioncall = result.functionCalls[0];

            const {name , args} = functioncall;

            const toolResponse = await functionName[name](args);
            
            const functionResponsePart = {
                name : functioncall.name,
                response : {
                    result : toolResponse,
                }
            }

            History.push({
                role : 'user',
                parts : [{functionResponse : functionResponsePart}]
            })
        }
        else{
            History.push({
               role:'model',
               parts:[{text:result.text}]
            });
            console.log(result.text);
            break;
        }

   }   

    
} 

while(true){
    const question  = readlineSync.question("ASK me anything ->");

    if(question == "exit"){
        break;
    }
    
    History.push({
        role : 'user',
        parts : [{text:question}]
    })
    await runAgent();
    
}


