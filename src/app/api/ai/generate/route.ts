import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { type, inputs } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      // Fallback mock/simulated AI generation if key is not configured in env
      const simulatedOutput = generateSimulatedAIContent(type, inputs);
      return NextResponse.json({
        success: true,
        source: "simulated",
        message: "ANTHROPIC_API_KEY is not set in environment. Returning structured demo response.",
        data: simulatedOutput,
      });
    }

    // Prepare system/user prompt based on request type
    const prompt = buildClaudePrompt(type, inputs);

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 2048,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Claude API Error:", errorText);
      return NextResponse.json(
        {
          success: false,
          error: "Claude API returned error",
          details: errorText,
          // Fallback to simulated if API call fails
          data: generateSimulatedAIContent(type, inputs),
        },
        { status: 500 }
      );
    }

    const data = await response.json();
    const resultText = data.content?.[0]?.text || "";

    return NextResponse.json({
      success: true,
      source: "claude-api",
      data: resultText,
    });
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

function buildClaudePrompt(type: string, inputs: any) {
  const brand = inputs.brandName || "Brand";
  const industry = inputs.industry || "Marketing";
  const audience = inputs.targetAudience || "General Audience";

  switch (type) {
    case "content-studio":
      return `You are an expert AI Marketing Assistant for Nuvixo.
Generate top-performing marketing content for ${brand} in the ${industry} space.
Target Audience: ${audience}
Platform: ${inputs.platform || "Instagram"}
Format: ${inputs.format || "Reel Script"}
Tone: ${inputs.tone || "Engaging"}
Goal: ${inputs.goal || "Growth"}

Provide clear, actionable, high-retention content (Hooks, Script/Body, Call To Action, Hashtags).`;

    case "strategist":
      return `You are Nuvixo's AI Marketing Strategist.
Create a comprehensive, 11-step digital marketing strategy for:
Business Name: ${brand}
Business Type: ${inputs.businessType || "Agency/SaaS"}
Target Audience: ${audience}
Budget: ${inputs.budget || "Medium"}
Duration: ${inputs.duration || "30 Days"}

Structure your response into:
1. Executive Summary
2. Target Audience & Buyer Persona
3. Brand Positioning & Core Value Prop
4. Content Pillars (3-4 Key Themes)
5. Recommended Channels & Format Mix
6. High-Impact Campaign Ideas
7. Weekly Execution Blueprint
8. Suggested 30-Day Content Calendar
9. Budget & Resource Allocation
10. KPIs & Measurement Metrics
11. Next Actionable Steps`;

    case "video-studio":
      return `You are Nuvixo's AI Video Producer.
Create a video production brief and scene-by-scene storyboard for:
Topic: ${inputs.topic || brand}
Platform: ${inputs.platform || "Instagram Reels"}
Duration: ${inputs.duration || "60s"}
Goal: ${inputs.goal || "Virality"}

Provide:
1. High-retention Hooks (3 options)
2. Scene-by-scene storyboard (Visuals, Audio, On-screen text, Camera notes)
3. Voiceover script
4. Music mood & Pacing guide
5. Call to action options`;

    case "crm-followup":
      return `Draft a personalized sales follow-up email for lead ${inputs.leadName} from ${inputs.company} interested in ${inputs.service}. Tone: Professional, helpful, concise.`;

    default:
      return `Generate digital marketing recommendations for ${brand}.`;
  }
}

function generateSimulatedAIContent(type: string, inputs: any) {
  const brand = inputs?.brandName || "Nuvixo Client";
  const platform = inputs?.platform || "Instagram";

  if (type === "strategist") {
    return `### 🚀 30-Day Growth Strategy for ${brand}

#### 1. Executive Summary
Positioning ${brand} as an industry leader through high-retention short-form video content, authority-building carousel posts, and targeted direct response campaigns.

#### 2. Target Audience & Buyer Persona
- **Primary Audience:** Founders, Creators & Marketing Leaders seeking rapid scaling.
- **Pain Points:** Lack of consistency, low engagement, time-consuming video editing.

#### 3. Core Content Pillars
- **Educational / Tactical:** How-to guides, industry teardowns, actionable growth tips.
- **Showcase / Proof:** Before/After video edits, view stats, client success stories.
- **Authority / Brand Story:** Behind the scenes, creative philosophy, agency insights.

#### 4. Recommended Channel Strategy
- **Instagram Reels / YouTube Shorts:** 4-5x per week (Hook-heavy, fast cuts).
- **LinkedIn:** 2-3x per week (In-depth breakdowns & carousel slides).
- **Email Newsletter:** 1x per week (Weekly marketing recap & offer pitch).

#### 5. Campaign Concept: "The 10x Content Sprint"
Launch a 14-day challenge highlighting rapid content iteration and AI-assisted production workflows.

#### 6. Weekly Execution Blueprint
- **Week 1:** Scripting & Batch Recording (10 Short-form scripts generated).
- **Week 2:** High-Pacing Video Editing & Distribution.
- **Week 3:** Engagement optimization & Lead capture workflow.
- **Week 4:** Performance review, analytics audit & campaign iteration.`;
  }

  if (type === "video-studio") {
    return `### 🎬 Video Production Brief: ${inputs?.topic || "High-Impact Hook Reel"}

**Platform:** ${platform} | **Target Duration:** ${inputs?.duration || "30s"} | **Aspect Ratio:** 9:16 Vertical

---

#### 🎣 High-Retention Hooks (Choose 1)
1. *"Stop making this #1 video editing mistake if you want more views..."*
2. *"How we generated 500k views with just 3 cuts..."*
3. *"The exact 30-second formula top creators use in 2026..."*

---

#### 📹 Scene-by-Scene Storyboard

| Scene | Duration | Visual Description | On-Screen Text / Caption | Audio / Sound Effect |
|-------|----------|--------------------|---------------------------|----------------------|
| 01 | 0:00 - 0:03 | Fast zoom-in on speaker holding phone with dramatic lighting | "STOP SCROLLING 🛑" | Whoosh sound effect + Punchy synth |
| 02 | 0:03 - 0:08 | Quick cuts showing raw footage vs edited color-graded video | "Raw vs Edited" | Upbeat bassline starts |
| 03 | 0:08 - 0:18 | Screen recording of AI script & motion graphics workflow | "3 Steps To 10x Reach" | Smooth voiceover |
| 04 | 0:18 - 0:25 | Client view counter graphic soaring to 2M views | "25M+ Views Generated" | Rising riser sound effect |
| 05 | 0:25 - 0:30 | Founder CTA pointing to link in bio button overlay | "Claim Your Free Strategy ↓" | Outro beat hit |

---

#### 🎙️ Voiceover Script
*"Most creators fail because their hooks are too slow. Here is how Nuvixo transforms plain videos into high-retention content that commands attention. Click the link to book your editing sprint today!"*`;
  }

  // Default content studio output
  return `### ✨ AI Content Package for ${brand}

**Platform:** ${platform} | **Format:** Short-Form Video / Reel Script

---

#### 📌 Hook Options
- **Hook 1 (Curiosity):** "The secret reason 90% of content fails in the first 3 seconds..."
- **Hook 2 (Direct):** "Here is the exact framework we use at Nuvixo to scale brands..."
- **Hook 3 (Contrarian):** "Stop posting daily until you fix this one content flaw..."

---

#### 📝 Script & Body
*"If you want to build an audience in 2026, content quality isn't optional—it's your baseline. 

Here are 3 rules for content that commands attention:
1. **Pacing:** Cut every filler frame.
2. **Visual Contrast:** Change visual elements every 2.5 seconds.
3. **Clear Call To Action:** Never end a video without telling viewers what to do next.

Save this reel and start implementing today!"*

---

#### 🏷️ Captions & Hashtags
Want to scale your brand's video reach effortlessly? Let Nuvixo handle your content strategy and editing. Comment 'GROW' or tap the link in bio!

#Nuvixo #ContentStrategy #VideoEditing #DigitalMarketing #AIContent #GrowthMarketing`;
}
