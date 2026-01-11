import { getSupabaseAdmin } from './supabase.server.js';

export interface PriceBreakdown {
    basePrice: number;
    nights: number;
    subtotal: number;
    weekendNights: number;
    weekendSurcharge: number;
    seasonalMultiplier: number;
    seasonalAdjustment: number;
    total: number;
    currency: string;
}

export interface PriceInput {
    roomTypeId: string;
    checkIn: Date;
    checkOut: Date;
    guestsCount: number;
}

interface RoomType {
    base_price: number;
    currency: string;
}

interface RateSettings {
    weekend_modifier: number;
}

interface SeasonalRule {
    multiplier: number;
}

/**
 * Calculate the total price for a booking.
 */
export async function calculatePrice(input: PriceInput): Promise<PriceBreakdown> {
    const supabase = getSupabaseAdmin();

    // Get room type base price
    const { data: roomType, error: roomError } = await supabase
        .from('room_types')
        .select('base_price, currency')
        .eq('id', input.roomTypeId)
        .single();

    if (roomError || !roomType) {
        throw new Error('Room type not found');
    }

    const typedRoomType = roomType as RoomType;

    // Get rate settings (weekend modifier)
    const { data: rateSettings } = await supabase
        .from('rate_settings')
        .select('weekend_modifier')
        .limit(1)
        .single();

    const typedRateSettings = rateSettings as RateSettings | null;
    const weekendModifier = typedRateSettings?.weekend_modifier ?? 1.15; // Default 15% weekend surcharge

    // Get applicable seasonal rules
    const { data: seasonalRules } = await supabase
        .from('seasonal_rules')
        .select('*')
        .lte('start_date', input.checkOut.toISOString().split('T')[0])
        .gte('end_date', input.checkIn.toISOString().split('T')[0]);

    const typedSeasonalRules = (seasonalRules ?? []) as SeasonalRule[];

    // Calculate nights
    const msPerDay = 1000 * 60 * 60 * 24;
    const nights = Math.ceil((input.checkOut.getTime() - input.checkIn.getTime()) / msPerDay);

    if (nights <= 0) {
        throw new Error('Invalid date range');
    }

    // Count weekend nights (Friday + Saturday)
    let weekendNights = 0;
    const currentDate = new Date(input.checkIn);

    for (let i = 0; i < nights; i++) {
        const dayOfWeek = currentDate.getDay();
        if (dayOfWeek === 5 || dayOfWeek === 6) {
            // Friday or Saturday
            weekendNights++;
        }
        currentDate.setDate(currentDate.getDate() + 1);
    }

    const weekdayNights = nights - weekendNights;

    // Base calculation
    const basePrice = Number(typedRoomType.base_price);
    const weekdayTotal = basePrice * weekdayNights;
    const weekendTotal = basePrice * weekendModifier * weekendNights;
    const subtotal = weekdayTotal + weekendTotal;
    const weekendSurcharge = weekendTotal - basePrice * weekendNights;

    // Apply seasonal multiplier (use highest applicable)
    let seasonalMultiplier = 1;
    if (typedSeasonalRules.length > 0) {
        seasonalMultiplier = Math.max(...typedSeasonalRules.map((r) => Number(r.multiplier)));
    }

    const seasonalAdjustment = subtotal * (seasonalMultiplier - 1);
    const total = subtotal * seasonalMultiplier;

    return {
        basePrice,
        nights,
        subtotal,
        weekendNights,
        weekendSurcharge,
        seasonalMultiplier,
        seasonalAdjustment,
        total: Math.round(total * 100) / 100,
        currency: typedRoomType.currency ?? 'USD'
    };
}

/**
 * Get price breakdown for display.
 */
export async function getPriceBreakdown(input: PriceInput): Promise<PriceBreakdown> {
    return calculatePrice(input);
}
