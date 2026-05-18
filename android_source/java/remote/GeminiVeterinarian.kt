package com.example.gramavaxi.remote

import com.google.ai.client.generativeai.GenerativeModel
import com.google.ai.client.generativeai.type.content
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class GeminiVeterinarian(apiKey: String) {
    private val generativeModel = GenerativeModel(
        modelName = "gemini-1.5-flash",
        apiKey = apiKey
    )

    suspend fun analyzeSymptoms(symptoms: String, isKannada: Boolean): String = withContext(Dispatchers.IO) {
        val languagePrompt = if (isKannada) "Respond in Kannada." else "Respond in English."
        val prompt = "You are a vet. Symptoms: $symptoms. Provide 3 first aid steps. $languagePrompt"
        
        try {
            val response = generativeModel.generateContent(prompt)
            response.text ?: "Please contact a local vet."
        } catch (e: Exception) {
            "Error analyzing symptoms. Check internet."
        }
    }
}
