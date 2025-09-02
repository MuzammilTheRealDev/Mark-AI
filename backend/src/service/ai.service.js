const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

const generateContent = async (prompt) => {
    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: prompt,
        config: {
            /* Temperature ka mtlb hota ha ka ap AI sa kis type ka response generate krwana chahta ho
            Is ki value 0 sy 2 ka darmiyan hoti ha. 
            0<= Temperature <=2
            Agr value 0 hogi to AI ka response ziada deterministic/to the point hoga.
            Agr value 2 hogi to AI ka response ziada creative hoga.
             */
            temperature: 0.7,
        }
    });
    return response.text

}

const generateChatTitle = async (prompt) => {
    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: prompt,
        config: {
            temperature: 0.5,
            systemInstruction: `  
            You are an assistant that generates short chat titles.
            Rules:
            - Maximum 4 words
            - No quotes or extra text
            - Summarize the user's first question`
        }
    })
    return response.text
}

const generateVectors = async (prompt) => {
    const response = await ai.models.embedContent({
        model: 'gemini-embedding-001',
        contents: prompt,
        config: {
            outputDimensionality: 768
        }
    });
    return response.embeddings[0].values
}

module.exports = {
    generateContent,
    generateChatTitle,
    generateVectors
}