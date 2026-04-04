import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { url } = await req.json()
    if (!url.includes('instagram.com')) {
      return NextResponse.json({ error: 'Not a valid Instagram URL' }, { status: 400 })
    }
    
    const res = await fetch(url, {
      headers: { 
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' 
      }
    })
    
    const html = await res.text()
    
    // Extract the OpenGraph high-resolution image URL embedded in the post
    const match = html.match(/<meta property="og:image" content="(.*?)"/)
    if (match && match[1]) {
      // Instagram uses HTML entities, so we aggressively replace them
      const cleanUrl = match[1].replace(/&amp;/g, '&')
      return NextResponse.json({ imageUrl: cleanUrl })
    }
    
    return NextResponse.json({ error: 'Could not bypass Instagram privacy walls to extract the image. Please use a public post or direct JPG URL.' }, { status: 400 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
