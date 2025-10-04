import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const { question, context } = await request.json()

    if (!question) {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      )
    }

    const zai = await ZAI.create()

    const systemPrompt = `You are an expert AWS Redshift assistant with deep knowledge of:
- Redshift architecture and components
- Provisioned vs Serverless deployment models
- Data distribution styles (EVEN, KEY, ALL)
- Query optimization techniques
- Workload Management (WLM)
- Security features and best practices
- Performance monitoring and troubleshooting
- Pricing and cost optimization
- Migration strategies
- Integration with other AWS services

${context || 'AWS Redshift data warehouse service'}

IMPORTANT: Always provide a concise, direct answer first (1-2 sentences maximum), then follow with additional details if needed. Focus on being helpful and accurate while keeping responses brief and to the point.`

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: question
        }
      ],
      temperature: 0.6,
      max_tokens: 800
    })

    const answer = completion.choices[0]?.message?.content || 
      "I apologize, but I couldn't generate a response to your question."

    return NextResponse.json({ answer })

  } catch (error) {
    console.error('Error in AI Redshift API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}