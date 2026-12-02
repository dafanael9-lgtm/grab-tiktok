import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();

    if (!url || !url.includes('tiktok.com')) {
      return NextResponse.json(
        { error: 'URL TikTok tidak valid' },
        { status: 400 }
      );
    }

    const res = await axios.post(
      'https://www.tikwm.com/api/',
      new URLSearchParams({ url, hd: '1' }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        timeout: 10000,
      }
    );

    const data = res.data;

    if (data.code !== 0) {
      return NextResponse.json(
        { error: 'Gagal ambil video, coba lagi' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      title: data.data.title,
      cover: `https://www.tikwm.com${data.data.cover}`,
      noWatermark: `https://www.tikwm.com${data.data.play}`,
      watermark: `https://www.tikwm.com${data.data.wmplay}`,
      music: `https://www.tikwm.com${data.data.music}`,
    });
  } catch (e) {
    return NextResponse.json(
      { error: 'Server error, coba lagi nanti' },
      { status: 500 }
    );
  }
    }
