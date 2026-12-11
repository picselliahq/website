import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isTwentyConfigured, submitLead } from '@/lib/twenty';
import { AttributionSchema } from '@/lib/attribution-schema';

const EmailSchema = z.string().email().max(320);
const PageUriSchema = z.string().max(500).catch('');
const MIN_SUBMIT_TIME_MS = 3000;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = EmailSchema.safeParse(body.email);

    if (!result.success) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    const email = result.data;

    // Bot prevention, as on /api/demo: honeypot filled or form sent too fast.
    // Answer success so bots learn nothing.
    if (typeof body.website === 'string' && body.website) {
      return NextResponse.json({ success: true });
    }
    if (typeof body.formLoadedAt === 'number' && Date.now() - body.formLoadedAt < MIN_SUBMIT_TIME_MS) {
      return NextResponse.json({ success: true });
    }
    const pageUri = PageUriSchema.parse(body.pageUri ?? '');
    // Never throws: a malformed payload parses to undefined.
    const attribution = AttributionSchema.parse(body.attribution);

    if (isTwentyConfigured()) {
      try {
        await submitLead({
          source: 'Blog Newsletter',
          pageUri: pageUri || 'https://picsellia.com/blog',
          email,
          attribution,
        });
      } catch (error) {
        console.error('Twenty newsletter submission failed:', error);
        return NextResponse.json({ error: 'Subscription failed' }, { status: 500 });
      }
    } else {
      // Log subscription when Twenty is not configured
      console.log('Newsletter signup (Twenty not configured):', email);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Newsletter API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
