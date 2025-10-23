import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

export async function analyzeTicket(title: string, description: string) {
  const prompt = `Analyze this customer support ticket and provide:
1. Suggested agent type (technical, billing, general)
2. Priority level (low, medium, high)
3. A brief suggested response

Ticket Title: ${title}
Ticket Description: ${description}

Return only JSON in this format:
{
  "agent_type": "technical|billing|general",
  "priority": "low|medium|high",
  "suggested_response": "brief response text"
}`

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    return JSON.parse(text)
  } catch (error) {
    console.error('Gemini API error:', error)
    return {
      agent_type: 'general',
      priority: 'medium',
      suggested_response: 'Thank you for your inquiry. We will get back to you soon.'
    }
  }
}
