import { NextRequest, NextResponse } from 'next/server';
import { withPublicApi } from '@/lib/api/guard';
import { connectToDatabase } from '@/lib/db/mongodb';
import { GeneralEnquiry } from '@/models/GeneralEnquiry';
import { BookingRequest } from '@/models/BookingRequest';

function generateBookingReference(): string {
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `DPF-${randomPart}`;
}

export const POST = withPublicApi(async (req: NextRequest) => {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;

  if (!body) {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const names = typeof body.names === 'string' ? body.names.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const weddingDate = typeof body.weddingDate === 'string' ? body.weddingDate.trim() : '';
  const weddingEndDate = typeof body.weddingEndDate === 'string' ? body.weddingEndDate.trim() : '';
  const flexibleDateLabel =
    typeof body.flexibleDateLabel === 'string' ? body.flexibleDateLabel.trim() : '';
  const location = typeof body.location === 'string' ? body.location.trim() : '';
  const venue = typeof body.venue === 'string' ? body.venue.trim() : '';
  const services = body.services;
  const selectedTier = typeof body.selectedTier === 'string' ? body.selectedTier.trim() : '';
  const ceremonies = Array.isArray(body.ceremonies)
    ? body.ceremonies.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    : [];
  const celebrationSide =
    typeof body.celebrationSide === 'string' ? body.celebrationSide.trim() : '';
  const estimatedGuests =
    typeof body.estimatedGuests === 'number' && Number.isFinite(body.estimatedGuests)
      ? body.estimatedGuests
      : undefined;
  const addOns = Array.isArray(body.addOns)
    ? body.addOns.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    : [];
  const notes = typeof body.notes === 'string' ? body.notes.trim() : '';

  const fieldErrors: Record<string, string> = {};
  if (!names) fieldErrors.names = 'Couple or contact name is required.';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (!phone || phone.replace(/\D/g, '').length < 7) {
    fieldErrors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        success: false,
        error: Object.values(fieldErrors)[0],
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const referenceId = generateBookingReference();

  // Attempt database persistence if MongoDB is configured
  try {
    await connectToDatabase();

    const parsedDate = weddingDate ? new Date(weddingDate) : null;
    const hasValidDate = Boolean(parsedDate && !Number.isNaN(parsedDate.getTime()));
    const parsedEndDate = weddingEndDate ? new Date(weddingEndDate) : null;
    const hasValidEndDate = Boolean(parsedEndDate && !Number.isNaN(parsedEndDate.getTime()));

    const serviceValue = Array.isArray(services)
      ? String(services[0] || 'both')
      : typeof services === 'string' && services.trim()
        ? services.trim()
        : 'both';

    const structuredSummaryParts = [
      selectedTier ? `Tier: ${selectedTier}` : '',
      celebrationSide ? `Side: ${celebrationSide}` : '',
      ceremonies.length > 0 ? `Ceremonies: ${ceremonies.join(', ')}` : '',
      addOns.length > 0 ? `Add-ons: ${addOns.join(', ')}` : '',
      flexibleDateLabel ? `Flexible Window: ${flexibleDateLabel}` : '',
    ].filter(Boolean);

    const combinedNotes = [
      `Ref: ${referenceId}`,
      ...structuredSummaryParts,
      notes,
    ]
      .filter(Boolean)
      .join('\n');

    if (hasValidDate && parsedDate) {
      await BookingRequest.create({
        brideName: names,
        email,
        phone,
        weddingDate: parsedDate,
        weddingEndDate: hasValidEndDate && parsedEndDate ? parsedEndDate : undefined,
        city: location || 'Odisha',
        venue: venue || undefined,
        estimatedGuests,
        services: Array.isArray(services)
          ? services.filter((s): s is string => typeof s === 'string')
          : [serviceValue],
        selectedPackage: !['both', 'photo', 'cinema', 'prewed'].includes(serviceValue)
          ? serviceValue
          : undefined,
        selectedTier: selectedTier || undefined,
        ceremonies,
        celebrationSide: celebrationSide || undefined,
        addOns,
        flexibleDateLabel: flexibleDateLabel || undefined,
        storyNotes: combinedNotes,
        status: 'pending',
      });
    } else {
      const dateNote = flexibleDateLabel
        ? `Flexible Season: ${flexibleDateLabel}. `
        : weddingDate
          ? `Preferred Date: ${weddingDate}. `
          : '';
      await GeneralEnquiry.create({
        name: names,
        email,
        phone,
        subject: `[${referenceId}] Wedding Inquiry for ${location || 'Odisha'} (${serviceValue})`,
        message: `${dateNote}${combinedNotes || 'Wedding photography and cinema inquiry.'}`,
        status: 'new',
      });
    }
  } catch (dbError) {
    console.warn('[InquiriesAPI] MongoDB persistence notice (fallback to logged intake):', dbError);
  }

  return NextResponse.json({
    success: true,
    referenceId,
    message: 'Your inquiry has been received. Our team will contact you within 24 hours.',
  });
});
